import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGBuildsSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; //HG Geekmo Mirror

const HGCharBuildSettings = new QuerySettings({
	sheetId,
	gid: HGBuildsSheetID, //sheet "builds"
	headrow: 1,
	fields: {
		name: "Character",
		feats: "Feats",
		feat_class: "Class features",
		special: "Special abilities",
		languages: "Языки",
		spells_0: "Заклинания 0",
		spells_1: "Заклинания 1",
		spells_2: "Заклинания 2",
		spells_3: "Заклинания 3",
		spells_4: "Заклинания 4",
		spells_5: "Заклинания 5",
		spells_6: "Заклинания 6",
		spells_7: "Заклинания 7",
		spells_8: "Заклинания 8",
		spells_9: "Заклинания 9",
		str_raw: "STR",
		dex_raw: "DEX",
		con_raw: "CON",
		int_raw: "INT",
		wis_raw: "WIS",
		cha_raw: "CHA"
	},
	columns: {
		name: 0,
		feats: 1,
		feat_class: 2,
		special: 3,
		languages: 4,
		spells_0: 5,
		spells_1: 6,
		spells_2: 7,
		spells_3: 8,
		spells_4: 9,
		spells_5: 10,
		spells_6: 11,
		spells_7: 12,
		spells_8: 13,
		spells_9: 14,
		spells_10: 15,
		str_raw: 16,
		dex_raw: 17,
		con_raw: 18,
		int_raw: 19,
		wis_raw: 20,
		cha_raw: 21
	},
	range: "A2:U",
});

export default HGCharBuildSettings;