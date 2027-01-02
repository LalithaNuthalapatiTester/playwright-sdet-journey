function boilWater() {
  return new Promise(done => {
    setTimeout(() => {
      console.log('2. Water has boiled');
      done();
    }, 3000);                       // takes 3 seconds
  });
}

async function makeTea() {
  console.log('1. Start boiling');
  await boilWater();
  console.log('3. Pour the tea');
}

makeTea();