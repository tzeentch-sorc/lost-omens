import React from 'react';
import {
    Group, SimpleCell, InfoRow
} from '@vkontakte/vkui';

import AccordionList from '../../common/components/AccordionList.js';
import { renderTextWithActions } from '../../../util/RenderTextWithActions.js';

const HGSpells = ({ spellist }) => {

    const data = [
        {
            id: "acc_spell_0",
            title: 'Заговоры',
            detail: 0,
        },
        {
            id: "acc_spell_1",
            title: 'Круг 1',
            detail: 1,
        },
        {
            id: "acc_spell_2",
            title: 'Круг 2',
            detail: 2,
        },
        {
            id: "acc_spell_3",
            title: 'Круг 3',
            detail: 3,
        },
        {
            id: "acc_spell_4",
            title: 'Круг 4',
            detail: 4,
        },
        {
            id: "acc_spell_5",
            title: 'Круг 5',
            detail: 5,
        },
        {
            id: "acc_spell_6",
            title: 'Круг 6',
            detail: 6,
        },
        {
            id: "acc_spell_7",
            title: 'Круг 7',
            detail: 7,
        },
        {
            id: "acc_spell_8",
            title: 'Круг 8',
            detail: 8,
        },
        {
            id: "acc_spell_9",
            title: 'Круг 9',
            detail: 9,
        }
    ];

    function renderSpells(text) {
        
        if (!text) return null; // or return '', depending on your needs
        const regex = /(\|)/g;
        const parts = text.split(regex);
        return parts.map((part) => {
            const icon = " · ";
            if (part == "|") {
                // Create a new icon instance with a unique key
                return icon;
            }
            return part;
        });
    };

    function createSpellRow(element) {
        return (
            <SimpleCell multiline key={element}>
                <InfoRow>{renderSpells(element)}</InfoRow>
            </SimpleCell>
        );
    }

    const sections = data
        .filter(({ detail }) => spellist[detail] && spellist[detail][0] != "")
        .map(({ id, title, detail }) => ({
            id,
            title,
            content: spellist[detail].sort((a, b) => {
                const cleanA = a.trim();
                const cleanB = b.trim();
                return cleanA.localeCompare(cleanB);
            }).map(e => createSpellRow(e))
        }));

    return (
        <Group
            id="tab-content-spells"
            aria-controls="tab-spells"
            role="tabpanel"
            mode="plain">
            <AccordionList sections={sections} />
        </Group>);

};

export default HGSpells;
