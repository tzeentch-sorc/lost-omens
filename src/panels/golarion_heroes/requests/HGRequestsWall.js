import React, { useRef } from 'react';
import {
    CardGrid, ContentCard, ContentBadge, Separator, Spacing
} from '@vkontakte/vkui';
import '../../common/css/RequestCard.css';

const HGRequestsWall = ({ requests }) => {

    const STATUS = {
        REJECTED: 'Отклонено',
        APPROVED: 'Подтверждено',
        PENDING: 'На рассмотрении'
    };
    const STATUS_BY_VALUE = {
        'Утверждено': STATUS.APPROVED,
        'Отклонено': STATUS.REJECTED,
    };

    const oldR = requests.filter(e => e.new !== "TRUE");
    const newR = requests.filter(e => e.new === "TRUE");

    const requestIds = useRef(new WeakMap());

    function getRequestKey(request) {
        let id = requestIds.current.get(request);

        if (!id) {
            id = crypto.randomUUID();
            requestIds.current.set(request, id);
        }

        return id;
    }

    function readRequestField(value) {
        if (typeof value !== 'string' || !value.trim()) return value;

        try {
            return JSON.parse(value);
        } catch {
            return value;
        }
    }

    function formatChoice(value) {
        if (Array.isArray(value)) {
            return value.map(formatChoice).filter(Boolean).join(', ');
        }
        if (value && typeof value === 'object') {
            return Object.entries(value)
                .map(([label, choice]) => {
                    const text = formatChoice(choice);
                    return text && `${label}: ${text}`;
                })
                .filter(Boolean)
                .join(', ');
        }

        const text = String(value ?? '').trim();
        return text.toLowerCase() === 'none' ? '' : text;
    }

    function formLvlupDescription(element) {
        const features = readRequestField(element.features);
        const spells = readRequestField(element.spells);
        const spellLevels = Array.isArray(spells?.levels) ? spells.levels : [];
        const spellRows = spellLevels.map(level => {
            const count = formatChoice(level?.count).replace(/\/-$/, '/−');
            const choices = formatChoice(level?.choices);
            if (!count && !choices) return null;

            const label = [level.level == null ? '' : `${level.level} ур.`, count]
                .filter(Boolean).join(' · ');
            return [label, choices].filter(Boolean).join(' — ');
        }).filter(Boolean);
        const hp = formatChoice(element.hp_rolled);
        const favoredBonus = formatChoice(element.fav);
        const rows = [
            ['Характеристика', formatChoice(element.increase)],
            ['Черты', formatChoice(features?.feats)],
            ['Особенности класса', formatChoice(features?.classFeatures)],
            ['Особенности', typeof features === 'string' ? formatChoice(features) : ''],
            ['Навыки', formatChoice(element.skills)],
            ['Переобучение', formatChoice(readRequestField(element.retrain)).replace(/\s*->\s*/g, ' → ')],
            [<>Заклинания <span className="request-card-details__hint">известно / в день</span></>, spellRows.join('\n'), 'spell-levels'],
            ['Заклинания', Array.isArray(spells?.levels) ? '' : formatChoice(spells)],
            ['Замена заклинания', formatChoice(element.spells_retrained).replace(/\s*->\s*/g, ' → ')],
        ].filter(([, text]) => text);

        if (!hp && !favoredBonus && !rows.length) return null;

        return (
            <span className="request-card-details">
                {(hp || favoredBonus) && (
                    <span className="request-card-details__summary">
                        {hp && <span className="request-card-details__stat"><span className="request-card-details__label">HP</span> {hp}</span>}
                        {favoredBonus && (
                            <span className="request-card-details__stat">
                                <span className="request-card-details__label">Бонус класса</span> {favoredBonus}
                            </span>
                        )}
                    </span>
                )}
                {rows.map(([label, text, key = label]) => (
                    <span key={key} className="request-card-details__row">
                        <span className="request-card-details__label">{label}</span>
                        <span className="request-card-details__value">{text}</span>
                    </span>
                ))}
            </span>
        );
    }
    function createRequestCard(element) {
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

        return (
            <ContentCard
                key={getRequestKey(element)}
                overTitle={element.note}
                title={element.class}
                description={formLvlupDescription(element)}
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
            {newR.length > 0 && <CardGrid size="l">{newR.map(createRequestCard)}</CardGrid>}

            {oldR.length > 0 && newR.length > 0 && <><Spacing size={12} /> <Separator /> <Spacing size={12} /></>}

            {oldR.length > 0 && <CardGrid size="l">{oldR.map(createRequestCard)}</CardGrid>}
        </>
    );


}
export default HGRequestsWall;
