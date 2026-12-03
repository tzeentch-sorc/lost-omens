import React, { useState, useEffect } from 'react';
import {
    Panel, Group, PanelHeaderBack, PanelHeader,
    ScreenSpinner, SplitCol, SplitLayout   
} from '@vkontakte/vkui';
import { useSearchParams, useRouteNavigator } from '@vkontakte/vk-mini-apps-router';


import HGRequestsTabPanel from './HGRequestsTabPanel.js';
import HGTransactionsWall from './HGTransactionsWall.js';
import HGAnnouncementsWall from './HGAnnouncementsWall.js';
import HGRequestsWall from './HGRequestsWall.js';

import HGTransactionsSettings from '../export_settings/HGTransactionsSettings.js'
import HGRequestsSettings from '../export_settings/HGRequestsSettings.js'
import HGAnnouncementsSettings from '../export_settings/HGAnnouncementsSettings.js'

import { HGCharacter } from '../../../consts.js'
import * as logger from '../../../util/Logger.js';
import Marquee from '../../common/components/Marquee.js';
import TransactionsPlaceholder from '../../common/placeholders/TransactionsPlaceholder.js';

const HGRequests = () => {

    const routeNavigator = useRouteNavigator();
    const [params, setParams] = useSearchParams();
    const [popout, setPopout] = useState(<ScreenSpinner />)

    const [selected, setSelected] = React.useState('transactions');

    const charName = params.get('CharName');
    
    const [transactions, setTransactions] = useState([]);
    const [lvlups, setLvlups] = useState([]);
    const [announcements, setAnnouncements] = useState([]);

    function hasTransactions() {
        return (transactions.length > 0);
    }

    function hasLvlups() {
        return (lvlups.length > 0);
    }

    function hasAnnouncements() {
        return (announcements.length > 0);
    }

    function renderSelectedTab() {
        switch (selected) {
            case 'transactions':
                return hasTransactions() ? (
                    //<HGTransactionsWall transactions={transactions}/>
                    <TransactionsPlaceholder text="Зато не обанкротился (пока)" />
                ) : (
                    <TransactionsPlaceholder text="Зато не обанкротился (пока)" />
                );
            case 'lvlup':
                return hasLvlups() ? (
                    //<HGRequestsWall requests={requests}/>
                    <TransactionsPlaceholder text="Зато не обанкротился (пока)" />
                ) : (
                    <TransactionsPlaceholder text="Зато не обанкротился (пока)" />
                );
            case 'announcements':
                return hasAnnouncements() ? (
                    <HGAnnouncementsWall announcements={announcements}/>
                ) : (
                    <TransactionsPlaceholder text="Зато не обанкротился (пока)" />
                );
            default:
                return null;
        }
    };

    useEffect(() => {
        async function fetchData() {
            //попытка получить через spreadsheetApp

            //получение транзакций
            /*
            let transactionsData = await HGTransactionsSettings.getFilteredQuery("name", charName);
            logger.log("transactions data", transactionsData);

            setTransactions(transactionsData);

            //получение левелапов
            let lvlupsData = await HGRequestsSettings.getFilteredQuery("name", charName);
            logger.log("lvlups data", lvlupsData);

            setLvlups(lvlupsData);*/

            //получение объявлений
            let announcementsData = await HGAnnouncementsSettings.getFilteredQuery("name", charName);
            logger.log("announcements data", announcementsData);

            setAnnouncements(announcementsData);

            setPopout(<ScreenSpinner state="done">Успешно</ScreenSpinner>);
            setTimeout(() => setPopout(null), 1000);
        }
        fetchData().catch(console.error);
	}, []);

    return (
        <Panel nav='requests'>
            <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.replace(HGCharacter, { keepSearchParams: true })} />}>
                <Marquee text={`Заявки`} speed={5} repeat={2} rightPadding={70} />
            </PanelHeader>
            <SplitLayout>
                <SplitCol>
                    <Group mode='card'>
                        <HGRequestsTabPanel
                            selected={selected}
                            setSelected={setSelected}
                        />
                        {renderSelectedTab()}
                    </Group>
                </SplitCol>
            </SplitLayout>
        </Panel>
    );
};

export default HGRequests;