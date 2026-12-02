import './vendor/peerjs/peerjs.min.js';
const emit=(type,detail)=>window.dispatchEvent(new CustomEvent('room:'+type,{detail}));
export function createRoomConnection(){
 let peer=null,connection=null,timer=null,host=false;
 const status=text=>emit('status',text);
 function close(){clearTimeout(timer);connection?.close();peer?.destroy();peer=null;connection=null;}
 function bind(conn){connection=conn;conn.on('open',()=>{clearTimeout(timer);status('Connected to the other device.');emit('connected',{host});});conn.on('data',data=>emit('data',data));conn.on('close',()=>emit('closed'));conn.on('error',()=>status('Connection interrupted. Return to the lobby and reconnect.'));}
 function start(isHost,code){close();host=isHost;status(isHost?'Creating your room…':'Joining room…');if(!window.Peer){status('Online connections are unavailable in this browser.');return;}
  const id=isHost?'wildchase-'+code:undefined;peer=new window.Peer(id,{debug:0});
  timer=setTimeout(()=>status('Could not connect. Check the room code and connection; some networks require a relay. Try the same Wi-Fi or another network.'),25000);
  peer.on('open',()=>{if(isHost){clearTimeout(timer);status('Room '+code+' is open. Waiting for the second device.');emit('created',code);}else bind(peer.connect('wildchase-'+code,{reliable:true,serialization:'json'}));});
  peer.on('connection',conn=>{if(!host||connection){conn.on('open',()=>{conn.send({type:'full'});conn.close();});return;}bind(conn);});
  peer.on('error',error=>{console.warn('Online room:',error.type,error.message);clearTimeout(timer);status(error.type==='peer-unavailable'?'Room not found. Check the code and keep the host tab open.':'Could not establish the room connection. Please retry.');});
 }
 return{host(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',bytes=crypto.getRandomValues(new Uint8Array(8)),code=Array.from(bytes,b=>chars[b%chars.length]).join('');start(true,code);},join(code){code=String(code).trim().toUpperCase();if(!/^[A-HJ-NP-Z2-9]{8}$/.test(code)){status('Enter the 8-character room code.');return;}start(false,code);},send(data){if(connection?.open&&connection.bufferSize<5)connection.send(data);},get connected(){return!!connection?.open;},close};
}
