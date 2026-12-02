import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGProgressionSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGProgressionSettings = new QuerySettings({
	sheetId,
	gid: HGProgressionSheetID, //sheet "progression" 
	headrow: 1,
	fields: {
		lvl: "lvl",
		exp: "exp"
	},

	columns: {
		lvl: 0,
		exp: 1,
	},
	range: "A1:B",
});

export default HGProgressionSettings;