function parent(m, n) {
  var a = 5;
  function sibling() {
    console.log("Testing");
  }
  function child() {
    console.log("Child" + a);
    sibling();
  }
  child();
  a = 10;
  console.log(a);
}
parent(5, 6);
