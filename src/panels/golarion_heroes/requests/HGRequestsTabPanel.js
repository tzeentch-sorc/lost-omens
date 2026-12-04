import React from 'react';
import {
    Icon24SubscriptionsOutline, Icon28MoneyTransferOutline, Icon48SwipeUp
} from '@vkontakte/icons'
import { FavouriteColor } from '../../../consts.js';

import CharTabPanel from '../../common/components/CharTabPanel.js';

const glow = { filter: `drop-shadow(0 0 4px ${FavouriteColor})` };

const tabs = [
    {
        id: 'transactions',
        title: 'Транзакции',
        icon: <Icon28MoneyTransferOutline width={24} height={24} color={FavouriteColor} style={glow} />,
    },
    {
        id: 'lvlup',
        title: 'Повышения',
        icon: <Icon48SwipeUp width={24} height={24} color={FavouriteColor} style={glow} />,
    },
    {
        id: 'announcements',
        title: 'Объявления',
        icon: <Icon24SubscriptionsOutline width={24} height={24} color={FavouriteColor} style={glow} />,
    }
];

const HGRequestsTabPanel = (props) => <CharTabPanel tabs={tabs} {...props} />;

export default HGRequestsTabPanel;
