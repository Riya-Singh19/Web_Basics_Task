// import { hostelService } from "./service/hostelService.js";

// let service = new hostelService();
// // console.log(service.loadData());
// // service.addResident("Abhi", 22, "8735803967", 107, "June");
// // service.removeResident("17722");
// service.updateresident("1772263364890", { roomNumber: 109 });


import { hostelService } from "./service/hostelService.js";
import "./UI/ui.js";
let service = new hostelService();
service.getOccupiedRooms();

