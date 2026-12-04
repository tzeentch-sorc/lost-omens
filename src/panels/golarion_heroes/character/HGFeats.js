import React from 'react';
import {
    Group, SimpleCell,
    InfoRow
} from '@vkontakte/vkui';

import { renderTextWithActions } from '../../../util/RenderTextWithActions.js';
import '../../common/css/CharacterSectionSurface.css';

const HGFeats = ({ featlist }) => {


    const data = [
        {
            id: "acc_feats",
            title: 'Черты',
            detail: 0,
        },
        {
            id: "acc_feat_speciak",
            title: 'Особые способности',
            detail: 1,
        },
        {
            id: "acc_feat_class",
            title: 'Классовые способности',
            detail: 2,
        }
    ];

    function createFeatRow(element) {
        var lvl = element.split('.')[0];
        var name = element.split('.')[1];
        var description ="Уровень "+lvl;
        return (
            <SimpleCell multiline key={element}>
                <InfoRow header={description}>{renderTextWithActions(name)}</InfoRow>
            </SimpleCell>
        );
    }

    return (
        <div className="character-section-surface">
            <Group id="feats" mode="plain" separator="hide">
                {data.map(
                    ({ id, title, detail }) => featlist[detail] && featlist[detail][0] != "" && (
                        <SimpleCell multiline key={id}>
                            <InfoRow header={<b>{title}</b>}>{featlist[detail].map(e => createFeatRow(e))}</InfoRow>
                        </SimpleCell>
                    )
                )}
            </Group>
        </div>
    );

};

export default HGFeats;
