import React from 'react';
import {
    Group, CardGrid, ContentCard, ContentBadge, Separator, Spacing
} from '@vkontakte/vkui';
import * as logger from '../../../util/Logger.js';

const HGAnnouncementsWall = ({ announcements }) => {
    // Для объявлений нет метки свежести
    const STATUS = {
        REJECTED: 'Отклонено',
        APPROVED: 'Подтверждено',
        PENDING: 'На рассмотрении'
    };
    const STATUS_BY_VALUE = {
        'Утверждено': STATUS.APPROVED,
        'Отклонено': STATUS.REJECTED,
    };

    function createAnnouncementCard(element) {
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
                key={element.title}
                overTitle={element.note}
                title={element.title}
                description={element.announcement}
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
            {logger.log(announcements)}
            {announcements.length > 0 && <CardGrid size="l">{announcements.map(createAnnouncementCard)}</CardGrid>}
        </>
    );


}
export default HGAnnouncementsWall;