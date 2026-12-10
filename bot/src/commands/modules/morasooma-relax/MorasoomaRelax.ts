import { ServerModule } from "commands/ServerModule";
import { IBotRuntime } from "core/IBotRuntime";
import { UserCommand } from "commands/modules/server/UserCommand";
import { TopCommand } from "commands/modules/server/TopCommand";
import { RecentCommand } from "commands/modules/server/RecentCommand";
import { LinkCommand } from "commands/modules/server/LinkCommand";
import { CompareCommand } from "commands/modules/server/CompareCommand";
import { LeaderboardCommand } from "commands/modules/server/LeaderboardCommand";

export class MorasoomaRelax extends ServerModule {
    constructor(bot: IBotRuntime) {
        super(["mx", "ьч"], bot);

        this.name = "Morasooma!Relax";
        this.link = "https://morasooma.net";
        this.replayCommand = "render_morasooma";
        this.forcedMode = 0;
        this.api = bot.api.morasoomaRx;
        this.beatmapProvider = bot.osuBeatmapProvider;
        this.db = bot.storage.gameServers.morasooma;

        this.registerCommand([
            new UserCommand(this, true),
            new TopCommand(this, true),
            new RecentCommand(this),
            new LinkCommand(this, "morasooma", bot.api.morasooma),
            new CompareCommand(this),
            new LeaderboardCommand(this),
        ]);
    }
}
