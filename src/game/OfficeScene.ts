import Phaser from "phaser";

class OfficeScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private wKey!: Phaser.Input.Keyboard.Key;
  private aKey!: Phaser.Input.Keyboard.Key;
  private sKey!: Phaser.Input.Keyboard.Key;
  private dKey!: Phaser.Input.Keyboard.Key;
  private eKey!: Phaser.Input.Keyboard.Key;

  // Tracks whether the player is near the computer
  private isNearComputer = false;

  constructor() {
    super("OfficeScene");
  }

  create() {
    // Office floor
    this.add.rectangle(400, 300, 800, 600, 0xf1f5f9);

    // Floor tiles
    const tileSize = 80;

    for (let x = 0; x < 800; x += tileSize) {
      for (let y = 0; y < 600; y += tileSize) {
        this.add.rectangle(
          x + tileSize / 2,
          y + tileSize / 2,
          tileSize,
          tileSize,
          0xe2e8f0,
        );
      }
    }

    // Welcome message
    this.add.text(250, 250, "Welcome to PixelWorks Office!", {
      fontSize: "28px",
      color: "#172554",
    });

    // Founder’s desk
    this.add.rectangle(400, 350, 100, 50, 0x92400e);

    // Founder’s chair
    this.add.rectangle(400, 400, 45, 35, 0x475569);

    // Computer monitor
    this.add.rectangle(400, 330, 45, 30, 0x1e293b);

    // Computer screen
    this.add.rectangle(400, 330, 35, 20, 0x38bdf8);

    // Invisible computer interaction area
    this.add.rectangle(400, 330, 120, 100, 0x000000, 0);

    // Create player
    this.player = this.add.rectangle(400, 450, 40, 40, 0x2563eb);

    // Arrow-key controls
    this.cursors = this.input.keyboard!.createCursorKeys();

    // WASD controls
    this.wKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W);

    this.aKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A);

    this.sKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S);

    this.dKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D);

    // E key for interaction
    this.eKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.E);
  }

  update(_time: number, delta: number) {
    // Player movement speed
    const speed = 200;
    const movement = speed * (delta / 1000);

    // Move left
    if (this.cursors.left.isDown || this.aKey.isDown) {
      this.player.x -= movement;
    }

    // Move right
    if (this.cursors.right.isDown || this.dKey.isDown) {
      this.player.x += movement;
    }

    // Move up
    if (this.cursors.up.isDown || this.wKey.isDown) {
      this.player.y -= movement;
    }

    // Move down
    if (this.cursors.down.isDown || this.sKey.isDown) {
      this.player.y += movement;
    }

    // Keep player inside the office
    this.player.x = Phaser.Math.Clamp(this.player.x, 20, 780);
    this.player.y = Phaser.Math.Clamp(this.player.y, 20, 580);

    // Calculate distance from player to computer
    const distance = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      400,
      330,
    );

    // Detect entering computer range
    if (distance < 80 && !this.isNearComputer) {
      this.isNearComputer = true;
      console.log("Player is near the computer!");
    }

    // Detect leaving computer range
    if (distance >= 80 && this.isNearComputer) {
      this.isNearComputer = false;
      console.log("Player moved away from the computer.");
    }

    // Interact with computer using E
    if (this.isNearComputer && Phaser.Input.Keyboard.JustDown(this.eKey)) {
      console.log("Opening company computer...");
    }
  }
}

export default OfficeScene;
