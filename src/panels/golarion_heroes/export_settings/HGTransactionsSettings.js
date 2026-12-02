import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGTransactionsSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGTransactionsSettings = new QuerySettings({
	sheetId,
	gid: HGTransactionsSheetID, //sheet "transactions" 
	headrow: 1,
	fields: {
		char: "Character",
		what: "What",
		items: "Items",
		status: "Status",
		comment: "GM comment",
		new: "New?"
	},

	columns: {
		char: 0,
		what: 1,
		items: 2,
		status: 3,
		comment: 4,
		new: 5
	},
	range: "A2:F",
});

export default HGTransactionsSettings;