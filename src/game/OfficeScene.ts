import Phaser from 'phaser';

export class OfficeScene extends Phaser.Scene {
 private player!: Phaser.GameObjects.Container;
 private playerBody!: Phaser.Physics.Arcade.Body;
 private keys!: { up: Phaser.Input.Keyboard.Key; down: Phaser.Input.Keyboard.Key; left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key; arrowUp: Phaser.Input.Keyboard.Key; arrowDown: Phaser.Input.Keyboard.Key; arrowLeft: Phaser.Input.Keyboard.Key; arrowRight: Phaser.Input.Keyboard.Key; interact: Phaser.Input.Keyboard.Key };
 private onInteract?: (target: 'computer'|'board') => void;
 constructor() { super('OfficeScene'); }
 create() {
  const width=960, height=570;
  this.cameras.main.setBackgroundColor('#17202c');
  // patterned floor
  for(let y=28;y<height-25;y+=64) for(let x=28;x<width-25;x+=64){
   this.add.rectangle(x,y,60,60,((x+y)/64)%2===0?0x202d3b:0x1c2835).setStrokeStyle(1,0x263545);
  }
  // room border and wall accents
  this.add.rectangle(width/2,14,width,28,0x0d131d);
  this.add.rectangle(width/2,height-14,width,28,0x0d131d);
  this.add.rectangle(14,height/2,28,height,0x0d131d);
  this.add.rectangle(width-14,height/2,28,height,0x0d131d);
  this.drawDesk(245,175); this.drawDesk(715,175); this.drawSofa(240,410); this.drawPlant(850,430);
  this.drawComputer(490,155); this.drawBoard(490,365);
  this.add.text(490,72,'YOUR STARTUP HQ',{fontFamily:'Arial',fontSize:'18px',fontStyle:'bold',color:'#a9bfd4'}).setOrigin(.5);
  this.player=this.makePlayer(490,260);
  this.physics.world.setBounds(30,35,width-60,height-70);
  // Arcade body on container isn't supported, use a rectangle body for smooth bounded movement
  this.physics.add.existing(this.player);
  this.playerBody=(this.player as any).body as Phaser.Physics.Arcade.Body; this.playerBody.setSize(28,30); this.playerBody.setCollideWorldBounds(true);
  this.keys=this.input.keyboard!.addKeys({up:'W',down:'S',left:'A',right:'D',arrowUp:'UP',arrowDown:'DOWN',arrowLeft:'LEFT',arrowRight:'RIGHT',interact:'E'}) as typeof this.keys;
  this.add.text(40,510,'WASD / ARROWS  •  E: INTERACT',{fontSize:'13px',fontFamily:'Arial',color:'#d0d9e4',backgroundColor:'#101722',padding:{x:12,y:8}});
  this.add.text(490,205,'COMPUTER',{fontSize:'12px',fontStyle:'bold',color:'#72d8e9'}).setOrigin(.5);
  this.add.text(490,416,'PROJECT BOARD',{fontSize:'12px',fontStyle:'bold',color:'#f0c77b'}).setOrigin(.5);
 }
 setInteractionHandler(handler:(target:'computer'|'board')=>void){this.onInteract=handler;}
 update(){
  if(!this.player||!this.keys)return;
  const body=this.playerBody; body.setVelocity(0);
  if(this.keys.left.isDown||this.keys.arrowLeft.isDown) body.setVelocityX(-190);
  if(this.keys.right.isDown||this.keys.arrowRight.isDown) body.setVelocityX(190);
  if(this.keys.up.isDown||this.keys.arrowUp.isDown) body.setVelocityY(-190);
  if(this.keys.down.isDown||this.keys.arrowDown.isDown) body.setVelocityY(190);
  body.velocity.normalize().scale(190);
  if(Phaser.Input.Keyboard.JustDown(this.keys.interact)){
   const p=this.player.getBounds();
   if(Phaser.Math.Distance.Between(p.centerX,p.centerY,490,155)<100) this.onInteract?.('computer');
   else if(Phaser.Math.Distance.Between(p.centerX,p.centerY,490,365)<115) this.onInteract?.('board');
   else this.onInteract?.('computer');
  }
 }
 private makePlayer(x:number,y:number){
  const c=this.add.container(x,y);
  c.add(this.add.ellipse(0,17,34,12,0x0b1118,.45));
  c.add(this.add.rectangle(0,5,27,30,0x5d8df5).setStrokeStyle(2,0xb6d0ff));
  c.add(this.add.circle(0,-15,13,0xf0c6a5).setStrokeStyle(2,0x8f604c));
  c.add(this.add.rectangle(0,-28,23,7,0x263247));
  c.add(this.add.circle(-5,-16,2,0x17202c)); c.add(this.add.circle(5,-16,2,0x17202c);
  return c;
 }
 private drawDesk(x:number,y:number){
  this.add.rectangle(x,y+14,150,76,0x60452f).setStrokeStyle(4,0x876344);
  this.add.rectangle(x,y-3,132,48,0x936a48).setStrokeStyle(2,0xb98a5d);
  this.add.rectangle(x,y-28,54,35,0x19232e).setStrokeStyle(3,0x637b91);
  this.add.rectangle(x,y-29,44,25,0x5ac6df);
  this.add.rectangle(x,y-8,66,5,0x2d3742);
  this.add.rectangle(x+43,y-8,25,5,0x1d2732);
 }
 private drawComputer(x:number,y:number){
  this.add.rectangle(x,y+4,135,76,0x60452f).setStrokeStyle(4,0x876344);
  this.add.rectangle(x,y-19,64,44,0x0d1722).setStrokeStyle(4,0x536d83);
  this.add.rectangle(x,y-20,53,32,0x4bd1d7);
  this.add.rectangle(x,y+8,76,7,0x26313c);
  this.add.rectangle(x,y+25,100,7,0x2c3845);
 }
 private drawBoard(x:number,y:number){
  this.add.rectangle(x,y,150,78,0x654c36).setStrokeStyle(4,0x98714e);
  this.add.rectangle(x,y,134,62,0x253747);
  this.add.rectangle(x-35,y-14,38,16,0x65c9c0); this.add.rectangle(x+18,y-14,47,16,0xe9bd6d);
  this.add.rectangle(x-20,y+13,66,13,0x7c91e5); this.add.rectangle(x+42,y+13,30,13,0xd77d87);
 }
 private drawSofa(x:number,y:number){this.add.rectangle(x,y,132,58,0x4b6e8a).setStrokeStyle(5,0x7198b7);this.add.rectangle(x,y-17,132,24,0x6388a8);this.add.rectangle(x-48,y,20,52,0x6388a8);this.add.rectangle(x+48,y,20,52,0x6388a8);}
 private drawPlant(x:number,y:number){this.add.rectangle(x,y+20,35,32,0xb66d4d).setStrokeStyle(3,0xd38b68);for(let i=0;i<5;i++)this.add.ellipse(x+(i-2)*12,y-10-Math.abs(i-2)*3,18,34,0x5ba77c).setRotation((i-2)*.3);}
}
