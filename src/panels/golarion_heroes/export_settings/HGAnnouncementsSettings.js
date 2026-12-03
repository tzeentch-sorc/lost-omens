import QuerySettings from '../../../util/QuerySettings.js';
import {HGSpreadSheetID, HGAnnouncementsSheetID} from '../../../consts.js'

const sheetId = HGSpreadSheetID; // HG Geekmo Mirror

const HGAnnouncementsSettings = new QuerySettings({
	sheetId,
	gid: HGAnnouncementsSheetID, //sheet "announcements" 
	headrow: 1,
	fields: {
		name: "char",
		title: "title",
		announcement: "announcement",
		comment: "comment",
		status: "is_approved",
		comment: "masters_comment"
	},

	columns: {
		name: 0,
		title: 1,
		announcement: 2,
		comment: 3,
		status: 4,
		comment: 5
	},
	range: "A2:F",
});

export default HGAnnouncementsSettings;