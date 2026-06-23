import create from "./create";
import deleteBooks from "./delete";
import selectAll from "./select";
import selectById from "./selectById";
import update from "./update";

const BooksModel = { create, deleteBooks, update, selectAll, selectById };

export default BooksModel;
