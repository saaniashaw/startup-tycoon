export type ProjectStatus = 'available' | 'active' | 'completed';
export interface Project { id: number; title: string; client: string; description: string; reward: number; days: number; difficulty: 'Easy'|'Medium'|'Hard'; status: ProjectStatus; }
export interface Employee { id: number; name: string; role: string; skill: number; salary: number; }
export interface GameState { cash: number; day: number; reputation: number; level: number; employees: Employee[]; projects: Project[]; upgrades: number; log: string[]; }
export const initialState: GameState = {
 cash: 10000, day: 1, reputation: 10, level: 1, employees: [], upgrades: 0,
 projects: [
  {id:1,title:'Cafe landing page',client:'Northstar Café',description:'Create a clean responsive website for a local café.',reward:4500,days:3,difficulty:'Easy',status:'available'},
  {id:2,title:'Inventory dashboard',client:'Green Basket',description:'Build a small stock tracking dashboard.',reward:7000,days:5,difficulty:'Medium',status:'available'},
  {id:3,title:'Clinic appointment portal',client:'CarePoint Clinic',description:'Design a booking flow and appointment admin screen.',reward:11000,days:7,difficulty:'Hard',status:'available'},
  {id:4,title:'Student study planner',client:'BrightPath Academy',description:'Create a simple planner for students.',reward:6000,days:4,difficulty:'Medium',status:'available'}
 ], log:['Day 1: You opened your tiny startup office. Make your first deal!']
};
