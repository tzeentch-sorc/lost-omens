import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGCharactersSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGCharInfoSettings = new QuerySettings({
	sheetId,
	gid: HGCharactersSheetID, //sheet "characters" 
	headrow: 1,
	fields: {
		name: "Character",
		lvl: "Level",
		exp: "Experience",
		gold: "Gold",
		multiclass: "Multiclass",
		fullname: "Fullname",
		race: "Race",
		subrace: "Subrace",
		quenta: "Quenta",
		personality: "Personality",
		img_vk: "Image",
		archetypes: "Archetypes"
	},
	columns: {
		name: 0,
		lvl: 1,
		exp: 2,
		gold: 3,
		multiclass: 4,
		fullname: 5,
		race: 6,
		subrace: 7,
		quenta: 8,
		personality: 9,
		img_vk: 10,
		archetypes: 11
	},
	range: "A2:L",
});

export default HGCharInfoSettings;
