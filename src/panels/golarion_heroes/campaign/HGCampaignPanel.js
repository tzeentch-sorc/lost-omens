import React from 'react';

import CampaignPanel from '../../common/components/CampaignPanel.js';
import HGPlayerInfoSettings from '../export_settings/HGPlayerInfoSettings.js'
import HGMastersInfoSettings from '../export_settings/HGMastersInfoSettings.js';

import {
	FormPreEnter, HGLvlupLink, HGLvlupChar,
	HGLvlupLevel, HGCharacter, 
	HGArticleLink, HGArticleImage, HGNoCharsCaption, HGNoCharsDescription
} from '../../../consts.js';

function lvlupFormLink({ name, lvl }) {
	return HGLvlupLink + FormPreEnter +
		HGLvlupChar + name +
		HGLvlupLevel + (parseInt(lvl, 10) + 1);
}

function createPreEnteredNewCharLink(fetchedUser, link) {
		var newLink = link + FormPreEnter +
			HGCreatePlayer + `${fetchedUser?.last_name || ''} ${fetchedUser?.first_name || ''}`.trim() +
			HGCreateVK + "vk.com/" + fetchedUser.screen_name;
		return newLink;
	}

const campaign = {
	key: 'HG',
	characterRoute: HGCharacter,
	playerInfoSettings: HGPlayerInfoSettings,
	mastersInfoSettings: HGMastersInfoSettings,
	keepsPlayerParam: true,
	lvlupFormLink,
	extraButton: { text: 'Доска Авроры', link: "" },
	noChars: {
		articleLink: HGArticleLink,
		articleImage: HGArticleImage,
		caption: HGNoCharsCaption,
		description: HGNoCharsDescription,
		action: <Button
			size="m"
			appearance="positive"
			onClick={() => window.open(createPreEnteredNewCharLink(fetchedUser, HGCreateLink), "_blank")}
		>
			Создать
		</Button>
	},
};

const HGCampaignPanel = ({ fetchedUser }) => (
	<CampaignPanel fetchedUser={fetchedUser} campaign={campaign} />
);

export default HGCampaignPanel;
