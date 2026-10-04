import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGPlayersSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGPlayerInfoSettings = new QuerySettings({
	sheetId,
	gid: HGPlayersSheetID, //sheet "players"
	headrow: 1,
	fields: {
		id: "VK",
		player: "Players",
		prio: "Priority",
		adv: "Last game",
		adv_date: "Game date",
		char_name: "Character",	
		char_class: "Class",
		race: "Race",
		lvl: "Level",
		lvl_up: "Needs Lvlup?"				
	},
	columns: {
		id: 0,
		player: 1,
		prio: 2,
		adv: 3,
		adv_date: 4,
		char_name: 5,
		char_class: 6,
		race: 7,
		lvl: 8,
		lvl_up: 9,
	},
	range: "A1:J",
});

export default HGPlayerInfoSettings;