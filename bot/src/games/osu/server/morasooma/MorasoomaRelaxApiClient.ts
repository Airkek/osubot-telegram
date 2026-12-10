import { MorasoomaApiClient } from "games/osu/server/morasooma/MorasoomaApiClient";
import { IGameUser } from "games/users/IGameUser";

export class MorasoomaRelaxApiClient extends MorasoomaApiClient {
    protected override getRuleset(): string {
        return "osurx";
    }

    override async getUser(...args: Parameters<MorasoomaApiClient["getUser"]>): Promise<IGameUser> {
        return super.getUser(args[0], 0);
    }

    override async getUserById(...args: Parameters<MorasoomaApiClient["getUserById"]>): Promise<IGameUser> {
        return super.getUserById(args[0], 0);
    }
}
