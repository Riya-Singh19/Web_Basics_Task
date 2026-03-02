import { Rooms } from "../model/rooms.js";
import { Resident } from "../model/residents.js";
import { roomsAvailability } from "../data/roomsData.js";

export class hostelService {
    private rooms: Rooms[] = [];
    private resident: Resident[] = [];
    constructor() {
        this.loadData();

    }

    loadData(): void {
        const storedRooms = localStorage.getItem("rooms");
        const storedesidents = localStorage.getItem("residents");
        // console.log(storedRooms);
        // console.log(storedesidents);  //null n undefined is a falsy value
        if (storedRooms) {
            this.rooms = JSON.parse(storedRooms); //converting  json format to normal JS
        } else {

            this.rooms = roomsAvailability;
        }

        if (storedesidents) {
            this.resident = JSON.parse(storedesidents); //converting  json format to normal JS
        } else {

            this.resident = [];
        }
        console.log(this.rooms);
        console.log(this.resident);


    }
    //to access outside the class-->getters for rooms and residents
    get getRooms() {
        return this.rooms;
    }
    get getResidents() {
        return this.resident;
    }

    //Storing data
    saveData() {
        localStorage.setItem("rooms", JSON.stringify(this.rooms));
        localStorage.setItem("residents", JSON.stringify(this.resident));
    }

    //add residents //these are to take input from user
    addResident(
        name: string,
        age: number,
        phone: string,
        roomNumber: number,
        checkInDate: string
    ) {
        //allot a room now after getting user data from user
        //1.allot a room 2.add/store their resident detials
        //iterate over the data present in roomsdata  not by for loop but by using "FIND"  if it will not match with data , it will return undefined
        const room = this.rooms.find((r) => r.roomNumber === roomNumber);
        //if user gives wrong room no which does not exist
        if (!room) {
            throw new Error("Room does't exist");
        }
        else if (room.isOccupied) {
            throw new Error("Room is already occcupied");
        }
        const newResident: Resident = {
            id: Date.now().toString(),
            name: name,
            age: age,
            phone: phone,
            roomNumber: roomNumber,
            checkInDate: checkInDate,
        };

        this.resident.push(newResident);
        room.isOccupied = true;
        this.saveData();
        // console.log(this.rooms);
        // console.log(this.resident);
    }
    //Deleting resident
    // delResident(id: string): void {
    //     // Find the resident
    //     const index = this.resident.findIndex(r => r.id === id);

    //     if (index === -1) {
    //         throw new Error("Resident not found");
    //     }
    //     const roomNumber = this.resident[index].roomNumber;
    //     this.resident.splice(index, 1);//splice(start index,delete count)
    //     const room = this.rooms.find(r => r.roomNumber === roomNumber);
    //     if (room) {
    //         room.isOccupied = false;
    //     }

    //     // Save updated data
    //     this.saveData();
    // }

    //DELETING RESIDENT
    removeResident(residentID: string) {
        const index = this.resident.findIndex((r) => r.id === residentID);
        if (index == -1) {
            throw new Error("resident ID doesn't exist");
        }
        const resident = this.resident[index];
        const room = this.rooms.find((r) => r.roomNumber == resident.roomNumber);
        if (!room) {
            throw new Error("Room doesn;t exist");
        }
        room.isOccupied = false;
        this.resident.splice(index, 1);
        this.saveData();
    }
    //get vacant rooms
    getVacantRooms() {
        this.rooms.filter((r) => !r.isOccupied);
    }
    //get occupied rooms
    getOccupiedRooms() {
        return this.rooms.filter((r) => r.isOccupied);
    }
    //get total rooms
    getRoomstates() {
        const total = this.rooms.length;
        const occupied = this.getOccupiedRooms.length;
        const result = total - occupied;

        return { total, occupied, result };
    }

    //UPDATE ROOM
    updateresident(rid: string,
        updatedData: {
            name?: string;
            age?: number;
            phone?: string;
            checkInDate?: string;
            roomNumber?: number;
        }) {
        const resident = this.resident.find(r => r.id === rid);
        if (!resident) {
            throw new Error("resident doesnot exist");
        }
        if (updatedData.roomNumber && updatedData.roomNumber !== resident.roomNumber) {
            const oldRoom = this.rooms.find(r => r.roomNumber === resident.roomNumber);
            const newRoom = this.rooms.find(r => r.roomNumber === updatedData.roomNumber);
            if (!newRoom) {
                throw new Error("new room doesnot exist");
            }
            if (newRoom.isOccupied) {
                throw new Error("Room is occupied");
            }
            if (oldRoom) {
                oldRoom.isOccupied = false;//free old room
            }
            newRoom.isOccupied = true;
            resident.roomNumber = updatedData.roomNumber;
        }
        // Update other fields
        if (updatedData.name !== undefined) resident.name = updatedData.name;
        if (updatedData.age !== undefined) resident.age = updatedData.age;
        if (updatedData.phone !== undefined) resident.phone = updatedData.phone;
        if (updatedData.checkInDate !== undefined) resident.checkInDate = updatedData.checkInDate;

        // Save updated data
        this.saveData();
        console.log("resident updated");

    }


}


