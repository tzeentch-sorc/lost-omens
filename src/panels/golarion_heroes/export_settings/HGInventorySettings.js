import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGInventorySheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGInventorySettings = new QuerySettings({
	sheetId,
	gid: HGInventorySheetID, //sheet "inventory"
	headrow: 1,
	fields: {
		name: "Item",
		cost: "Cost",
		count: "Q-ty",
		owner: "Owner",
		link_ext: "Link",
		category: "Category"
	},
	columns: {
		name: 0, cost: 1, count: 2, owner: 3, link_ext: 4, category: 5
	},
	range: "A2:F",
});

export default HGInventorySettings;