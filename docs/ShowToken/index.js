(function(e,s,o){"use strict";let t;var d={onLoad:function(){t=s.registerCommand({name:"token",displayName:"token",description:"Show your own token (only you can see this)",displayDescription:"Show your own token (only you can see this)",applicationId:"-1",inputType:1,type:1,options:[],execute:function(r,a){const i=o.findByProps("sendBotMessage"),u=o.findByProps("getToken");if(typeof i?.sendBotMessage!="function")return;const n=u?.getToken?.();i.sendBotMessage(a.channel.id,typeof n=="string"&&n?`Your token (only you can see this):
\`\`\`
${n}
\`\`\``:"Couldn't read the token module.")}})},onUnload:function(){return t?.()}};return e.default=d,Object.defineProperty(e,"__esModule",{value:!0}),e})({},vendetta.commands,vendetta.metro);
