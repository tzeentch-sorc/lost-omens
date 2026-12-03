import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGRequestsSheetID} from '../../../consts.js'


const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGRequestsSettings = new QuerySettings({
	sheetId,
	gid: HGRequestsSheetID, //sheet "requests" 
	headrow: 1,
	fields: {
		name: "Char",
		class: "ClassLevel",
		hp_rolled: "HP",
		fav: "FavoredBonus",
		increase: "AbilityScoreIncrease",
		features: "Features",
		skills: "SkillRanks",
		retrain: "Retrain",
		spells: "Spells",
		spells_retrained: "SpellsRetrained",
		note: "PlayerNote",
		status: "Status",
		comment: "GMComment",
		new: "IsNew"
	},

	columns: {
		name: 0,
		class: 1,
		hp_rolled: 2,
		fav: 3,
		increase: 4,
		features: 5,
		skills: 6,
		retrain: 7,
		spells: 8,
		spells_retrained: 9,
		note: 10,
		status: 11,
		comment: 12,
		new: 13
	},
	range: "A2:N",
});

export default HGRequestsSettings;