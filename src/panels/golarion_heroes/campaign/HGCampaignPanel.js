import React from 'react';
import { Button } from '@vkontakte/vkui';

import CampaignPanel from '../../common/components/CampaignPanel.js';
import HGPlayerInfoSettings from '../export_settings/HGPlayerInfoSettings.js'
import HGMastersInfoSettings from '../export_settings/HGMastersInfoSettings.js';

import {
	FormPreEnter, HGLvlupLink, HGLvlupChar,
	HGLvlupLevel, HGCharacter, HGCreateLink, HGCreatePlayer, HGCreateVK,
	HGArticleLink, HGArticleImage, HGNoCharsCaption, HGNoCharsDescription, HGPublicLink
} from '../../../consts.js';

import {
    Icon12ArrowUpRightOutSquareOutline
} from '@vkontakte/icons'

function lvlupFormLink({ name, lvl }) {
	return HGLvlupLink + FormPreEnter +
		HGLvlupChar + name +
		HGLvlupLevel + (parseInt(lvl, 10) + 1);
}

function createPreEnteredNewCharLink(fetchedUser) {
	return HGCreateLink + FormPreEnter +
		HGCreatePlayer + `${fetchedUser?.last_name || ''} ${fetchedUser?.first_name || ''}`.trim() +
		HGCreateVK + "vk.com/" + (fetchedUser?.screen_name || '');
}

// Кнопка «Создать» подставляет в форму текущего пользователя,
// поэтому описание кампании собирается внутри компонента, а не на уровне модуля.
const createCampaign = (fetchedUser) => ({
	key: 'HG',
	characterRoute: HGCharacter,
	playerInfoSettings: HGPlayerInfoSettings,
	mastersInfoSettings: HGMastersInfoSettings,
	keepsPlayerParam: true,
	lvlupFormLink,
	extraButton: { text: 'Справочник', link: HGPublicLink, icon: <Icon12ArrowUpRightOutSquareOutline width={14} height={14} /> },
	noChars: {
		articleLink: HGArticleLink,
		articleImage: HGArticleImage,
		caption: HGNoCharsCaption,
		description: HGNoCharsDescription,
		action: <Button
			size="m"
			appearance="positive"
			after={<Icon12ArrowUpRightOutSquareOutline width={14} height={14}/>}
			onClick={() => window.open(createPreEnteredNewCharLink(fetchedUser), "_blank")}
		>
			Создать
		</Button>
	},
	showPrio: false,
});

const HGCampaignPanel = ({ fetchedUser }) => (
	<CampaignPanel 
		fetchedUser={fetchedUser} 
		campaign={createCampaign(fetchedUser)}
	 />
);

export default HGCampaignPanel;
