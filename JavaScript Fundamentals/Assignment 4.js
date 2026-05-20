const names = ['alice', 'bob', 'carol'];

const capitalized = names.map(name => {
  return name.charAt(0).toUpperCase() + name.slice(1);
});

console.log(capitalized);

