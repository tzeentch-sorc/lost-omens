import React, { useRef }  from 'react';
import {
    CardGrid, ContentCard, ContentBadge, Separator, Spacing
} from '@vkontakte/vkui';
import '../../common/css/RequestCard.css';
import '../../common/css/TransactionCard.css';

function splitItems(line) {
    const items = [];
    const brackets = [];
    let start = 0;

    for (const [index, char] of line.split('').entries()) {
        if (char === '(' || char === '[') brackets.push(char);
        const open = brackets[brackets.length - 1];
        if ((char === ')' && open === '(') || (char === ']' && open === '[')) brackets.pop();

        if (char === ',' && !brackets.length) {
            items.push(line.slice(start, index).trim());
            start = index + 1;
        }
    }

    return [...items, line.slice(start).trim()].filter(Boolean);
}

function renderItem(item) {
    const [, quantity = '1', name] = item.match(/^(?:(\d+)\s+)?(.+)$/u);

    return <><span className="transaction-card__quantity">{quantity}{/^gold$/i.test(name) ? '' : ' ×'}</span> {name}</>;
}

function normalizeCharacterName(name) {
    return (name ?? '').normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase();
}

function formTransactionDescription(value, charName) {
    const lines = String(value ?? '').split(/\r\n|\n|\r/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) return null;

    const currentCharacter = normalizeCharacterName(charName);
    const groups = [];
    for (const line of lines) {
        if (/^[+-]/u.test(line)) {
            for (const item of splitItems(line)) {
                const change = item.match(/^([+-])\s*(.+)$/u);
                if (!change) {
                    groups.push({ text: item });
                    continue;
                }

                const [, sign, details] = change;
                const previous = groups[groups.length - 1];
                if (previous?.sign === sign) {
                    previous.items.push(details);
                } else {
                    groups.push({
                        sign,
                        label: sign === '+' ? 'Получено' : 'Убрано из инвентаря',
                        items: [details],
                    });
                }
            }
            continue;
        }

        const transfer = line.match(/^(.+?)\s*(?:->|→|>)\s*([^:]+):\s*(.+)$/u);
        if (transfer) {
            const [, from, to, items] = transfer;
            const sender = from.trim();
            const recipient = to.trim();
            const isSender = Boolean(currentCharacter) && normalizeCharacterName(sender) === currentCharacter;
            const isRecipient = Boolean(currentCharacter) && normalizeCharacterName(recipient) === currentCharacter;
            const direction = isSender === isRecipient ? null : isSender ? 'outgoing' : 'incoming';
            groups.push({ sender, recipient, direction, items: splitItems(items) });
        } else {
            groups.push({ text: line });
        }
    }

    return (
        <span className="request-card-details transaction-card">
            {groups.map(({ sign, label, sender, recipient, direction, items, text }, index) => (
                <span key={index} className="transaction-card__group">
                    {text ?? (
                        <>
                            {sign ? (
                                <span className={sign === '+' ? 'transaction-card__incoming' : 'transaction-card__outgoing'}>
                                    {label}
                                </span>
                            ) : (
                                <span className="transaction-card__transfer-heading">
                                    {direction === 'outgoing' && <span className="transaction-card__outgoing">Отдано</span>}
                                    {direction === 'incoming' && <span className="transaction-card__incoming">Получено</span>}
                                    <span className="transaction-card__route">
                                        <span className="transaction-card__participant">{sender}</span>
                                        <span className="transaction-card__arrow"> → </span>
                                        <span className="transaction-card__participant">{recipient}</span>
                                    </span>
                                </span>
                            )}
                            <span className={sign ? 'transaction-card__items' :
                                'transaction-card__items transaction-card__transfer-items'}>
                                {items.map((item, itemIndex) => (
                                    <span key={itemIndex}>{renderItem(item)}</span>
                                ))}
                            </span>
                        </>
                    )}
                </span>
            ))}
        </span>
    );
}

const HGTransactionsWall = ({ transactions, charName }) => {

    const STATUS = {
        REJECTED: 'Отклонено',
        APPROVED: 'Подтверждено',
        PENDING: 'На рассмотрении'
    };
    const STATUS_BY_VALUE = {
        'Утверждено': STATUS.APPROVED,
        'Отклонено': STATUS.REJECTED,
    };

    const oldT = transactions.filter(e => e.new !== "TRUE");
    const newT = transactions.filter(e => e.new === "TRUE");

    const transIds = useRef(new WeakMap());

    function getTransactionKey(transaction) {
        let id = transIds.current.get(transaction);

        if (!id) {
            id = crypto.randomUUID();
            transIds.current.set(transaction, id);
        }

        return id;
    }

    function createTransactionCard(element) {
        if (element.count === 0) return null;
        let mode = "plain";
        let appearance = "neutral";

        // normalize status: use PENDING for any unknown value
        const status = STATUS_BY_VALUE[element.status] ?? STATUS.PENDING;

        switch (status) {
            case STATUS.REJECTED:
                mode = "tint";
                appearance = "accent-red";
                break;
            case STATUS.APPROVED:
                mode = "outline";
                appearance = "accent-green";
                break;
            case STATUS.PENDING:
            default:
                mode = "plain";
                appearance = "neutral";
                break;
        }
        /*
        fields: {
		    +name: "Character",
		    +what: "What",
		    +items: "Items",
		    +status: "Status",
		    +comment: "GM comment",
		    +new: "New?"
	    },
        */

        return (
            <ContentCard
                key={getTransactionKey(element)}
                overTitle={''}
                title={element.what}
                description={formTransactionDescription(element.items, charName)}
                caption={<><ContentBadge
                    size="s"
                    appearance={appearance}
                    mode='outline'>
                    {status}
                </ContentBadge>  {element.comment}</>}
                mode={mode}
            />
        );
    }
    return (

        <>
            {newT.length > 0 && <CardGrid size="l">{newT.map(createTransactionCard)}</CardGrid>}

            {oldT.length > 0 && newT.length > 0 && <><Spacing size={12} /> <Separator /> <Spacing size={12} /></>}

            {oldT.length > 0 && <CardGrid size="l">{oldT.map(createTransactionCard)}</CardGrid>}
        </>
    );


}
export default HGTransactionsWall;
