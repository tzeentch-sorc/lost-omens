import React from 'react';
import {
    SimpleCell,
    Header, Group, CardGrid, Card
} from '@vkontakte/vkui';
import {
    Icon28WidgetsOutline, Icon36CoinsStacks3Outline, Icon56Stars3Outline,
    Icon28HourglassErrorBadgeOutline
} from '@vkontakte/icons'


const HGMainInfo = ({ gold, experience, level, multiclass, to_lvlup }) => {

    return (
        <Group mode='card' header={<Header size="s">Ресурсы и опыт персонажа</Header>}>
            <CardGrid size='m'>
                <Card key="gold">
                    <Header size="m">Золото</Header>
                    <SimpleCell before={<Icon36CoinsStacks3Outline width={24} height={24} />}>{gold}</SimpleCell>
                </Card>
                <Card key="experience">
                    <Header size="m">Уровень</Header>
                    <SimpleCell before={<Icon56Stars3Outline width={24} height={24} />}>
                        {experience && level && (level + " (" + experience + " XP)")} {!experience && ("unknown")}
                    </SimpleCell>
                </Card>
            </CardGrid>
            <CardGrid size='m'>
                <Card key="multiclass">
                    <Header size="m">Класс</Header>
                    <SimpleCell before={<Icon28WidgetsOutline width={24} height={24} />}>{multiclass}</SimpleCell>
                </Card>
                <Card key="lvlcountdown">
                    <Header size="m">
                        Опыта до {level && (parseInt(level, 10) + 1)} {!level && (" ??? ")} ур.
                    </Header>
                    <SimpleCell before={<Icon28HourglassErrorBadgeOutline width={24} height={24} />}>
                        {experience && level && (to_lvlup + " ед.")}
                        {(!experience || !level) && (" ??? ")}
                    </SimpleCell>
                </Card>
            </CardGrid>
        </Group>)
}

export default HGMainInfo;