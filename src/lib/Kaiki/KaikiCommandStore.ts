import { CommandStore } from "@sapphire/framework";
import KaikiStrategy from "./KaikiStrategy";

export default class KaikiCommandStore extends CommandStore {
    strategy: KaikiStrategy;
    
    constructor() {
        super();
        this.strategy = new KaikiStrategy();
    }
}