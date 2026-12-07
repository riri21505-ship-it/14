import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ==============================
// シーン・カメラ・レンダラー
// ==============================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(5, 4, 7);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 編集可能なオブジェクトを管理
const editableObjects = [];



// ==============================
// OrbitControls
// ==============================
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// ==============================
// ライト・座標軸
// ==============================
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xffffff, 80);
light.position.set(4, 6, 5);
scene.add(light);

scene.add(new THREE.AxesHelper(5));



// ==============================
// River（川）の作成
// ==============================

// 川の形状
const riverShape = new THREE.Shape();

riverShape.moveTo(-50, 10);

riverShape.bezierCurveTo(
    -30, 20, -20, 0, -5, 5
);

riverShape.bezierCurveTo(
    10, 10, 20, 25, 35, 15
);

riverShape.bezierCurveTo(
    45, 10, 50, 5, 55, 5
);

riverShape.lineTo(55, -3);

riverShape.bezierCurveTo(
    35, 0, 20, 15, 5, -2
);

riverShape.bezierCurveTo(
    -10, -15, -25, -8, -50, 2
);

riverShape.closePath();

// 川のジオメトリ
const riverGeometry = new THREE.ShapeGeometry(riverShape);

// 川のマテリアル
const riverMaterial = new THREE.MeshStandardMaterial({
    color: 0x45b9e8,
    roughness: 0.3,
    side: THREE.DoubleSide
});

// 川のメッシュ
const river = new THREE.Mesh(
    riverGeometry,
    riverMaterial
);

// 川を水平に寝かせる
river.rotation.x = -Math.PI / 2;

// 草原より0.01上に配置
river.position.y = -0.09;

scene.add(river);



// ==============================
// Railway Bridge（鉄橋）の作成
// ==============================

// 鉄橋グループ
const bridge = new THREE.Group();

// 橋の床
const deckGeometry = new THREE.BoxGeometry(16, 0.5, 5);

const deckMaterial = new THREE.MeshStandardMaterial({
    color: 0x795438
});

const deck = new THREE.Mesh(deckGeometry, deckMaterial);

// レールの高さに合わせる
deck.position.y = 0.01;

bridge.add(deck);


// ==============================
// 橋の両側の柵
// ==============================

const railGeometry = new THREE.BoxGeometry(16, 0.8, 0.3);

const bridgeRailMaterial = new THREE.MeshStandardMaterial({
    color: 0x573923
});
const rail1 = new THREE.Mesh(
    railGeometry,
    bridgeRailMaterial
);

rail1.position.set(0, 0.49, -2.3);
bridge.add(rail1);

const rail2 = new THREE.Mesh(
    railGeometry,
    bridgeRailMaterial
);

rail2.position.set(0, 0.49, 2.3);
bridge.add(rail2);
// ==============================
// 橋脚
// ==============================

const pillarGeometry = new THREE.BoxGeometry(0.8, 2, 0.8);

const pillarMaterial = new THREE.MeshStandardMaterial({
    color: 0x8b8174
});

for (let x = -6; x <= 6; x += 12) {

    for (let z = -1.5; z <= 1.5; z += 3) {

        const pillar = new THREE.Mesh(
            pillarGeometry,
            pillarMaterial
        );

        pillar.position.set(x, -1.1, z);

        bridge.add(pillar);
    }
}

// ==============================
// 鉄橋の配置
// ==============================

// 円形レールの右側に向ける
bridge.rotation.y = Math.PI / 1.5;

// 川を跨ぐ位置に配置
bridge.position.set(6, -0.1,-5);

// 鉄橋を移動可能にする
bridge.userData.editable = true;
editableObjects.push(bridge);

scene.add(bridge);



// ==============================
// 円形レールの作成
// ==============================

// レールの寸法
const centerRadius = 9.5;
const railWidth = 1.5;
const innerRadius = centerRadius - railWidth / 2;
const outerRadius = centerRadius + railWidth / 2;

// レールの太さ
const railThickness = 0.06;

// レールをまとめるGroup
const RailGroup = new THREE.Group();

// ==============================
// レールのマテリアル
// ==============================

const railMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    metalness: 0.7,
    roughness: 0.4
});

// ==============================
// 内側のレール
// ==============================

const innerRailGeometry = new THREE.TorusGeometry(
    innerRadius,
    railThickness,
    12,
    100
);

const innerRail = new THREE.Mesh(
    innerRailGeometry,
    railMaterial
);

innerRail.rotation.x = Math.PI / 2;
innerRail.position.y = 0.26;

RailGroup.add(innerRail);

// ==============================
// 外側のレール
// ==============================

const outerRailGeometry = new THREE.TorusGeometry(
    outerRadius,
    railThickness,
    12,
    100
);

const outerRail = new THREE.Mesh(
    outerRailGeometry,
    railMaterial
);

outerRail.rotation.x = Math.PI / 2;
outerRail.position.y = 0.26;

RailGroup.add(outerRail);

// ==============================
// 枕木の作成
// ==============================

// 枕木の形状
const sleeperGeometry = new THREE.BoxGeometry(
    0.3,
    0.2,
    1.5
);

// 枕木の材質
const sleeperMaterial = new THREE.MeshStandardMaterial({
    color: 0x79502b
});

// 枕木の原型
const sleeperTemplate = new THREE.Mesh(
    sleeperGeometry,
    sleeperMaterial
);

// 枕木をまとめるGroup
const sleepersGroup = new THREE.Group();

// 30本の枕木を配置
for (let i = 0; i < 30; i++) {

    // 回転の中心となるGroup
    const pivot = new THREE.Group();

    // 枕木を複製
    const sleeper = sleeperTemplate.clone();

    // 円の中心から9.5離れた位置に置く
    sleeper.position.set(0, 0.1, 9.5);

    pivot.add(sleeper);

    // 12度ずつ回転
    pivot.rotation.y = i * Math.PI * 2 / 30;

    sleepersGroup.add(pivot);
}

// 枕木をレールのGroupに追加
RailGroup.add(sleepersGroup);

// シーンに追加
scene.add(RailGroup);


// ==============================
// 山と丘の作成
// ==============================

// Hill material
const hillMaterial = new THREE.MeshStandardMaterial({
    color: 0x6b9b58,
    roughness: 1
});

// Hill 1
const hill1Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill1 = new THREE.Mesh(hill1Geometry, hillMaterial);

hill1.scale.set(18, 7, 10);
hill1.position.set(-30, 3, -35);

// 追加
hill1.userData.editable = true;
editableObjects.push(hill1);


scene.add(hill1);

// Hill 2
const hill2Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill2 = new THREE.Mesh(hill2Geometry, hillMaterial);

hill2.scale.set(15, 6, 12);
hill2.position.set(5, 2, -42);

// 追加
hill2.userData.editable = true;
editableObjects.push(hill2);

scene.add(hill2);


// Hill 3
const hill3Geometry = new THREE.SphereGeometry(1, 24, 16);
const hill3 = new THREE.Mesh(hill3Geometry, hillMaterial);

hill3.scale.set(20, 8, 12);
hill3.position.set(35, 4, -32);

// 追加
hill3.userData.editable = true;
editableObjects.push(hill3);

scene.add(hill3);


// ==============================
// 山の作成
// ==============================

const mountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x668477,
    roughness: 1
});

// Mountain 1
const mountain1Geometry = new THREE.ConeGeometry(12, 22, 8);
const mountain1 = new THREE.Mesh(
    mountain1Geometry,
    mountainMaterial
);
mountain1.position.set(-25, 11, -55);

// 追加
mountain1.userData.editable = true;
editableObjects.push(mountain1);

scene.add(mountain1);

// Mountain 2
const mountain2Geometry = new THREE.ConeGeometry(16, 28, 8);
const mountain2 = new THREE.Mesh(
    mountain2Geometry,
    mountainMaterial
);
mountain2.position.set(10, 14, -60);

// 追加
mountain2.userData.editable = true;
editableObjects.push(mountain2);

scene.add(mountain2);


// ==============================
// 遠くの山並み
// ==============================

const farMountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x9bb9b0,
    roughness: 1
});

const farMountain1 = new THREE.Mesh(
    new THREE.ConeGeometry(25, 30, 8),
    farMountainMaterial
);

farMountain1.position.set(-35, 12, -90);

// 追加
farMountain1.userData.editable = true;
editableObjects.push(farMountain1);

scene.add(farMountain1);

const farMountain2 = new THREE.Mesh(
    new THREE.ConeGeometry(30, 35, 8),
    farMountainMaterial
);

farMountain2.position.set(20, 14, -95);

// 追加
farMountain2.userData.editable = true;
editableObjects.push(farMountain2);

scene.add(farMountain2);



// ==============================
// 木の作成
// ==============================

// Tree group
function createTree(x, z, size) {

    const tree = new THREE.Group();

    // Trunk（幹）
    const trunkGeometry = new THREE.CylinderGeometry(
        0.4, 0.6, 3, 8
    );

    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x79502b
    });

    const trunk = new THREE.Mesh(
        trunkGeometry,
        trunkMaterial
    );

    trunk.position.y = 1.5;
    tree.add(trunk);

    // Leaves（葉）
    const leavesGeometry = new THREE.ConeGeometry(
        2, 5, 8
    );

    const leavesMaterial = new THREE.MeshStandardMaterial({
        color: 0x287a38
    });

    const leaves = new THREE.Mesh(
        leavesGeometry,
        leavesMaterial
    );

    leaves.position.y = 5;
    tree.add(leaves);

// Tree position and size
tree.position.set(x, -1.7, z);
tree.scale.set(size, size, size);

// 追加
tree.userData.editable = true;
editableObjects.push(tree);

scene.add(tree);
}

// ==============================
// 線路周辺に木を配置
// ==============================

createTree(-18, -18, 1.5);
createTree(-25, 5, 1.2);
createTree(22, -20, 1.5);
createTree(28, 10, 1.3);
createTree(-35, 25, 1.8);
createTree(35, 30, 1.6);

// House group
const house = new THREE.Group();

// House body
const houseBodyGeometry = new THREE.BoxGeometry(6, 4, 5);

const houseBodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2e5c9
});

const houseBody = new THREE.Mesh(
    houseBodyGeometry,
    houseBodyMaterial
);

houseBody.position.y = 2;
house.add(houseBody);

// Roof
const roofGeometry = new THREE.ConeGeometry(
    4.5, 3, 4
);

const roofMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b4938
});

const roof = new THREE.Mesh(
    roofGeometry,
    roofMaterial
);

roof.rotation.y = Math.PI / 4;
roof.position.y = 5.5;
house.add(roof);

// House position
house.position.set(30, -1.7, 25);

scene.add(house);


// Create a small railway station
function createStation(x, z, rotation) {

    const station = new THREE.Group();

    // Materials
    const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0x999999
    });

    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xf0dfbd
    });

    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x65432d
    });

    const woodMaterial = new THREE.MeshStandardMaterial({
        color: 0x79502b
    });

    // Platform
    const platform = new THREE.Mesh(
        new THREE.BoxGeometry(16, 0.5, 5),
        platformMaterial
    );

    platform.position.y = 0.25;
    station.add(platform);

    // Station building
    const building = new THREE.Mesh(
        new THREE.BoxGeometry(6, 3, 4),
        wallMaterial
    );

    building.position.set(-3, 2, 0);
    station.add(building);

    // Roof
    const roof = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.4, 5),
        roofMaterial
    );

    roof.position.set(-3, 3.7, 0);
    station.add(roof);

    // Shelter posts
    for (let z = -2; z <= 2; z += 4) {

        const post = new THREE.Mesh(
            new THREE.BoxGeometry(0.25, 3, 0.25),
            woodMaterial
        );

        post.position.set(4, 1.75, z);
        station.add(post);
    }

    // Shelter roof
    const shelterRoof = new THREE.Mesh(
        new THREE.BoxGeometry(5, 0.3, 5),
        roofMaterial
    );

    shelterRoof.position.set(4, 3.3, 0);
    station.add(shelterRoof);

    // Station sign
    const sign = new THREE.Mesh(
        new THREE.BoxGeometry(3.5, 1, 0.2),
        woodMaterial
    );

    sign.position.set(0, 4.5, -2.2);
    station.add(sign);

    // Bench
    const bench = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.25, 0.7),
        woodMaterial
    );

    bench.position.set(4, 1, 0);
    station.add(bench);

    // Position and rotation
    station.position.set(x, -1.7, z);
    station.rotation.y = rotation;

    scene.add(station);

    return station;
}

const station = createStation(10, 12, Math.PI / 6);
station.userData.editable = true;
editableObjects.push(station);



// Create a wooden fence
function createFence(x, z, length, rotation) {
  const fence = new THREE.Group();

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x80552f,
  });

  // Number of fence posts
  const postCount = Math.floor(length / 3);

  // Vertical posts
  for (let i = 0; i <= postCount; i++) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 1.5, 0.25),
      woodMaterial,
    );

    post.position.set(-length / 2 + (length / postCount) * i, 0.75, 0);

    fence.add(post);
  }

  // Horizontal rails
  for (let y = 0.5; y <= 1; y += 0.5) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.2, 0.2),
      woodMaterial,
    );

    rail.position.set(0, y, 0);
    fence.add(rail);
  }

  fence.position.set(x, -1.7, z);
  fence.rotation.y = rotation;

  scene.add(fence);

  return fence;
}
// Fence around the house
createFence(25, 30, 15, 0);
createFence(25, 40, 15, 0);

// Fence beside the road
createFence(40, 15, 20, Math.PI / 2);


function createDirtRoad(points, width) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p.x, 0, p.z)),
  );

  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0xad895f,
    roughness: 1,
    side: THREE.DoubleSide,
  });

  const roadPoints = curve.getPoints(50);
  const vertices = [];
  const indices = [];

  for (let i = 0; i < roadPoints.length; i++) {
    const point = roadPoints[i];
    const tangent = curve.getTangent(i / (roadPoints.length - 1));

    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

    const left = point.clone().addScaledVector(side, width / 2);
    const right = point.clone().addScaledVector(side, -width / 2);

    vertices.push(left.x, -1.58, left.z, right.x, -1.58, right.z);

    if (i < roadPoints.length - 1) {
      const n = i * 2;
      indices.push(n, n + 2, n + 1);
      indices.push(n + 1, n + 2, n + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const road = new THREE.Mesh(geometry, roadMaterial);
  scene.add(road);

  return road;
}

const road = createDirtRoad(
  [
    { x: 15, z: 25 },
    { x: 20, z: 28 },
    { x: 25, z: 25 },
    { x: 30, z: 20 },
    { x: 35, z: 22 },
    { x: 40, z: 28 },
    { x: 45, z: 30 },
  ],
  4,
);
road.userData.editable = true;
editableObjects.push(road);



// Load sky panorama image
const skyTexture = new THREE.TextureLoader().load("aaa.webp");

skyTexture.colorSpace = THREE.SRGBColorSpace;

// Sky material
const skyMaterial = new THREE.MeshBasicMaterial({
  map: skyTexture,
  side: THREE.BackSide,
  depthWrite: false,
});

// Large cylinder surrounding the landscape
const skyGeometry = new THREE.CylinderGeometry(
  120, // Top radius
  120, // Bottom radius
  300, // Height
  64, // Radial segments
  1,
  true, // Open-ended cylinder
);

const sky = new THREE.Mesh(skyGeometry, skyMaterial);

// Raise the cylinder
sky.position.y = 100;

scene.add(sky);
//地面の設定
// Grassland
const grassGeometry = new THREE.PlaneGeometry(200, 200);

// Load grass texture
const grassTexture = new THREE.TextureLoader().load("bbb.jpg");

grassTexture.wrapS = THREE.RepeatWrapping;
grassTexture.wrapT = THREE.RepeatWrapping;

grassTexture.repeat.set(8, 8);

grassTexture.colorSpace = THREE.SRGBColorSpace;

// Grass material
const grassMaterial = new THREE.MeshStandardMaterial({
  map: grassTexture,
  roughness: 1,
});
const grassland = new THREE.Mesh(grassGeometry, grassMaterial);

// Lay the plane horizontally
grassland.rotation.x = -Math.PI / 2;

grassland.position.y = -1.7; // Adjust the height as needed

scene.add(grassland);





 // ==============================
 // Wheelクラス
 // ==============================
class Wheel extends THREE.Object3D {
    constructor(radius, width, segments, color, x, y, z) {
        super();

        const geometry = new THREE.CylinderGeometry(
            radius,
            radius,
            width,
            segments
        );

        const material = new THREE.MeshStandardMaterial({
            color: color,
            wireframe: true
        });

        const mesh = new THREE.Mesh(geometry, material);

        this.position.set(x, y, z);

        // 車輪を横向きにする
        mesh.rotation.x = Math.PI / 2;

        this.add(mesh);
    }

    // 車輪の自転
    rotateWheel(speed) {
        this.rotation.z += speed;
    }
}


// ==============================
// ToyTrainクラス
// ==============================
class ToyTrain extends THREE.Group {
    constructor() {
        super();

        // 車体
        const bodyGeometry = new THREE.BoxGeometry(3, 0.8, 1.2);
        const bodyMaterial = new THREE.MeshPhongMaterial({
            color: 0x159447
        });

        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.set(0, 1, 0);
        this.add(body);

        // 運転席
        const cabinGeometry = new THREE.BoxGeometry(1.2, 1.2, 1.1);
        const cabinMaterial = new THREE.MeshPhongMaterial({
            color: 0x2030cc
        });

        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.set(-0.65, 2, 0);
        this.add(cabin);

        // 煙突
        const chimneyGeometry = new THREE.CylinderGeometry(
            0.18, 0.25, 0.7, 32
        );

        const chimneyMaterial = new THREE.MeshPhongMaterial({
            color: 0x493333
        });

        const chimney = new THREE.Mesh(
            chimneyGeometry,
            chimneyMaterial
        );

        chimney.position.set(0.9, 1.75, 0);
        this.add(chimney);

        // 大車輪2つ
        this.wheelBig1 = new Wheel(
            0.48, 0.18, 32, 0xff0000,
            1.0, 0.48, 0.68
        );

        this.wheelBig2 = new Wheel(
            0.48, 0.18, 32, 0xff0000,
            1.0, 0.48, -0.68
        );

        this.add(this.wheelBig1);
        this.add(this.wheelBig2);

        // 小車輪4つ
        this.wheelSmall1 = new Wheel(
            0.22, 0.14, 32, 0xff0000,
            -1.2, 0.35, 0.68
        );

        this.wheelSmall2 = new Wheel(
            0.22, 0.14, 32, 0xff0000,
            -1.2, 0.35, -0.68
        );

        this.wheelSmall3 = new Wheel(
            0.22, 0.14, 32, 0xff0000,
            -0.5, 0.35, 0.68
        );

        this.wheelSmall4 = new Wheel(
            0.22, 0.14, 32, 0xff0000,
            -0.5, 0.35, -0.68
        );

        this.add(this.wheelSmall1);
        this.add(this.wheelSmall2);
        this.add(this.wheelSmall3);
        this.add(this.wheelSmall4);
    }

    // 6つの車輪を回転させる
    rotateWheels(speed) {
        this.wheelBig1.rotateWheel(speed);
        this.wheelBig2.rotateWheel(speed);

        this.wheelSmall1.rotateWheel(speed);
        this.wheelSmall2.rotateWheel(speed);
        this.wheelSmall3.rotateWheel(speed);
        this.wheelSmall4.rotateWheel(speed);
    }
}


// ==============================
// ToyTrainを1台インスタンス化
// ==============================
const toytrain = new ToyTrain();

// ==============================
// 公転グループ
// ==============================

const orbitGroup = new THREE.Group();

// ToyTrainを公転グループに入れる
orbitGroup.add(toytrain);

// 円の中心から10だけ離す
toytrain.position.set(9.5, 0, 0);

// ★ 列車の向きを進行方向に合わせる
toytrain.rotation.y = Math.PI / 2;

// シーンに追加
scene.add(orbitGroup);
// ==============================
// アニメーション
// ==============================

function animate() {
    requestAnimationFrame(animate);

    // 公転
    orbitGroup.rotation.y += 0.01;

    // 車輪の自転
    toytrain.rotateWheels(0.1);

    controls.update();
    renderer.render(scene, camera);
}

animate();


// ==============================
// ウィンドウサイズ変更
// ==============================
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});