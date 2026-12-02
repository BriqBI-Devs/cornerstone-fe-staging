import { createContext, useContext } from "react";

/** What every home card can read about the grid. To share more later, add a field here and in TileGrid's provider. */
export const TileEditingContext = createContext({ editing: false });

/** The grid's state. `editing` is true while the layout is edited, so a card that can be empty shows a placeholder there and nothing live. */
export const useTileEditing = () => useContext(TileEditingContext);
