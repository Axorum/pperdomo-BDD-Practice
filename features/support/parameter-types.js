import { defineParameterType } from "@cucumber/cucumber";
import { validUser, invalidUser } from "../../data/credentials.js";

defineParameterType({
    name: "userType",
    regexp: /valid|invalid/,
    transformer: function (text) {
        if (text === 'valid'){
            return validUser;
        }
        return invalidUser;
    }
})