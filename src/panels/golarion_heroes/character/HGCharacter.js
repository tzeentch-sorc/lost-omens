import React, { useState, useEffect } from 'react';
import {
	Panel, Group, PanelHeaderBack, PanelHeader,
	SplitCol, SplitLayout, Div, ModalRoot, ModalPage, ModalPageHeader,
	List, SimpleCell, InfoRow, Cell, Title, Text, Separator, Button
} from '@vkontakte/vkui';
import { useSearchParams, useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

import InventoryPlaceholder from '../../common/placeholders/InventoryPlaceholder.js';
import SpellsPlaceholder from '../../common/placeholders/SpellsPlaceholder.js';
import Marquee from '../../common/components/Marquee.js';
import HGCharTabPanel from './HGCharTabPanel.js';
import HGSpells from './HGSpells.js';
import Inventory from '../../common/components/Inventory.js';
import AddItem from '../../common/components/AddItem.js';
import HGMainInfo from './HGMainInfo.js';
import HGDescription from './HGDescription.js';
import HGQuenta from './HGQuenta.js';

import HGInventorySettings from '../export_settings/HGInventorySettings.js'
import HGCharBuildSettings from '../export_settings/HGCharBuildSettings.js'
import HGCharInfoSettings from '../export_settings/HGCharInfoSettings.js'
import HGProgressionSettings from '../export_settings/HGProgressionSettings.js'

import { getVkPhotoSrc } from '../../../util/GetVkPhotoSrc';

import '../../common/css/Character.css';

import HGFeatPanel from './HGFeatPanel.js';
import * as logger from '../../../util/Logger.js';
import { renderTextWithActions } from '../../../util/RenderTextWithActions.js';

import {
	HGCampaign, VKToken, FormPreEnter,
	HGAddItemLink, HGAddItemChar, HGRequests
} from '../../../consts.js'

const HGCharacter = () => {

	const routeNavigator = useRouteNavigator();
	const [params, setParams] = useSearchParams();
	const [inventory, setInventory] = useState([]);
	const [fullname, setFullname] = useState("");
	const [img, setImg] = useState();
	const [description, setDescription] = useState("");
	const [race, setRace] = useState("");
	const [mult, setMult] = useState("");
	const [arch, setArch] = useState("");
	const [subrace, setSubRace] = useState("");
	const [quenta, setQuenta] = useState("");
	const [wealth, setWealth] = useState(0);
	const [gold, setGold] = useState(0);
	const [experience, setExperience] = useState(0);
	const [to_lvlup, setToLvlup] = useState(null);
	const [level, setLevel] = useState();
	const [spell_0, setSpell_0] = useState();
	const [spell_1, setSpell_1] = useState();
	const [spell_2, setSpell_2] = useState();
	const [spell_3, setSpell_3] = useState();
	const [spell_4, setSpell_4] = useState();
	const [spell_5, setSpell_5] = useState();
	const [spell_6, setSpell_6] = useState();
	const [spell_7, setSpell_7] = useState();
	const [spell_8, setSpell_8] = useState();
	const [spell_9, setSpell_9] = useState();
	const [feats, setFeats] = useState();
	const [feat_class, setFeatClass] = useState();
	const [special, setSpecial] = useState();

	const [selected, setSelected] = React.useState('inventory');

	// const [popout, setPopout] = useState(<ScreenSpinner />)
	const charName = params.get('CharName');
	const player = params.get('Player');

	function hasSpells() {
		return (
			Array.isArray(spell_0) && spell_0[0] !== "" ||
			Array.isArray(spell_1) && spell_1[0] !== "" ||
			Array.isArray(spell_2) && spell_2[0] !== "" ||
			Array.isArray(spell_3) && spell_3[0] !== "" ||
			Array.isArray(spell_4) && spell_4[0] !== "" ||
			Array.isArray(spell_5) && spell_5[0] !== "" ||
			Array.isArray(spell_6) && spell_6[0] !== "" ||
			Array.isArray(spell_7) && spell_7[0] !== "" ||
			Array.isArray(spell_8) && spell_8[0] !== "" ||
			Array.isArray(spell_9) && spell_9[0] !== ""
		);
	}
	function hasInventory() {
		return (inventory.length > 0);
	}
	function spellist() {
		return ([spell_0, spell_1, spell_2,
			spell_3, spell_4, spell_5, spell_6,
			spell_7, spell_8, spell_9]
		)
	}
	function featlist() {
		return ([feats, special, feat_class])
	}

	function createAddItemLink(charName, link) {
		var newLink = link + FormPreEnter +
			HGAddItemChar + encodeURIComponent(charName);
		return newLink;
	};

	function renderSelectedTab() {
		switch (selected) {
			case 'inventory': {
				const addItemLink = charName ? createAddItemLink(charName, HGAddItemLink) : undefined;
				return hasInventory() ? (
					<Inventory
						inventory={inventory}
						totalWealth={wealth}
						addItemLink={addItemLink}
						renderName={renderTextWithActions}
					/>
				) : (
					<>
						{addItemLink && <AddItem link={addItemLink} />}
						<InventoryPlaceholder />
					</>
				);
			}
			case 'spells':
				return hasSpells() ? (
					<HGSpells spellist={spellist()} />
				) : (
					<SpellsPlaceholder />
				);
			default:
				return null;
		}
	};

	const openRequests = (element) => {
		params.set('CharName', element);
		setParams(params);
		routeNavigator.push(HGRequests, { keepSearchParams: true });
	}

	const [activeModal, setActiveModal] = useState(null);


	useEffect(() => {
		async function fetchData() {
			//попытка получить через spreadsheetApp
			//получение золота, уровня, мультикласса, архетипов и опыта
			let characterInfoData = await HGCharInfoSettings.getFilteredQuery("name", charName);
			logger.log("character info data", characterInfoData);
			setGold(characterInfoData[0].gold);
			setExperience(characterInfoData[0].exp);
			setLevel(characterInfoData[0].lvl);
			setMult(characterInfoData[0].multiclass);
			setArch(characterInfoData[0].archetypes)

			//получение таблицы опыта
			let progressionData = await HGProgressionSettings.getQueryAll();
			logger.log("progression data", progressionData);
			const nextLevel = Number(characterInfoData[0].lvl) + 1;
			const nextLevelExp = progressionData?.find(({ lvl }) => Number(lvl) === nextLevel)?.exp;
			const remainingExp = Number(nextLevelExp?.trim() || NaN) - Number(characterInfoData[0].exp?.trim() || NaN);
			setToLvlup(
				Number.isFinite(remainingExp)
					? Math.max(0, remainingExp)
					: null
			);

			// получение данных для описания
			if (characterInfoData[0].img_vk) {
				const url = await getVkPhotoSrc(characterInfoData[0].img_vk, VKToken);
				if (url) setImg(url);
			}
			if (characterInfoData[0].fullname) {
				setFullname(characterInfoData[0].fullname);
			} else {
				setFullname(charName);
			}
			setRace(characterInfoData[0].race);
			setSubRace(characterInfoData[0].subrace);

			setDescription(characterInfoData[0].personality);
			setQuenta(characterInfoData[0].quenta);

			//получение инвентаря
			let inventoryData = await HGInventorySettings.getFilteredQuery("owner", charName);
			logger.log("inventory data", inventoryData);

			if (inventoryData[0] && inventoryData[0].name) {
				setInventory(inventoryData.sort((a, b) => b.cost - a.cost))
				const totalCost = inventoryData.reduce((counter, elem) => counter + Number(elem.cost) * Number(elem.count), 0);
				setWealth(totalCost);
			}

			//получение черт, заклинаний
			let characterBuildData = await HGCharBuildSettings.getFilteredQuery("name", charName);
			logger.log("character build data", characterBuildData);

			setSpell_0(characterBuildData[0].spells_0.split(','));
			setSpell_1(characterBuildData[0].spells_1.split(','));
			setSpell_2(characterBuildData[0].spells_2.split(','));
			setSpell_3(characterBuildData[0].spells_3.split(','));
			setSpell_4(characterBuildData[0].spells_4.split(','));
			setSpell_5(characterBuildData[0].spells_5.split(','));
			setSpell_6(characterBuildData[0].spells_6.split(','));
			setSpell_7(characterBuildData[0].spells_7.split(','));
			setSpell_8(characterBuildData[0].spells_8.split(','));
			setSpell_9(characterBuildData[0].spells_9.split(','));

			setFeats(characterBuildData[0].feats.split(','));
			setSpecial(characterBuildData[0].special.split(','));
			setFeatClass(characterBuildData[0].feat_class.split(','));

		}
		fetchData().catch(console.error);

		const appRoot = document.querySelector('.vkuiAppRoot');
		if (!appRoot) return;

		if (activeModal) {
			appRoot.style.overflow = 'hidden';
		} else {
			appRoot.style.overflow = '';
		}
	}, [activeModal]);

	return (
		<Panel nav='char'>
			<PanelHeader className="panelHeader" before={<PanelHeaderBack onClick={() => routeNavigator.replace(HGCampaign, { keepSearchParams: true })} />}>
				<Marquee text={charName} speed={5} repeat={2} rightPadding={70} />
			</PanelHeader>
			<SplitLayout>
				<SplitCol>
					<HGMainInfo
						charName={charName}
						gold={gold}
						experience={experience}
						level={level}
						multiclass={mult}
						to_lvlup={to_lvlup}
						openRequests={openRequests}
					/>
					<Group mode="card">
						<HGFeatPanel featlist={featlist()} />
						<HGDescription imageSrc={img} fullname={fullname} description={description} race={race} subrace={subrace} archetype={arch} />
						{quenta && <HGQuenta text={quenta} />}
					</Group>
					<Group mode='card'>
						<HGCharTabPanel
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

export default HGCharacter;
