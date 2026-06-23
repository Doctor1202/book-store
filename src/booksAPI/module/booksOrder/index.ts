import createBookOrder from "./createBookOrder";
import getActiveBookOrder from "./getActiveBookOrder";
import getAllBookOrder from "./getAllBookOrder";
import getArchiveBookOrder from "./getArchiveBookOrder";
import getBookOrderById from "./getBookOrderById";
import patchBookOrderByIdArchive from "./patchBookOrderArchive";
import patchBookOrderById from "./patchBookOrderById";

const BookOrderServices = {
	createBookOrder,
	getActiveBookOrder,
	getAllBookOrder,
	getArchiveBookOrder,
	getBookOrderById,
	patchBookOrderByIdArchive,
	patchBookOrderById,
};

export default BookOrderServices;
