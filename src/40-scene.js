// Study 01. The opening at (0,-2) is deliberately unpressurised for now.
const YARD=10, COLOUR={frame:navy};
function buildScene(){
  palette();
  hall();
  utilities();
  travelPoster();
  furnishings();
  surface();
  cabin(-11.5,-16,4.07,'02');
  cabin(11.5,-16,3.8,'03');
  bridge();
  panels();
  rover();
  traveller(-1.04,2.28,.58,false);
  traveller(3.16,-.81,2.77,true);
  robot(1.18,1.24);
}
function groundAt(x,z,y){return walker.floorAt(x,z,y);}
