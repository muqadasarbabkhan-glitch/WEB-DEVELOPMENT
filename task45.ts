function buildCar45(manufacturer: string, model: string, options?: { [key:string]: any }) {
  const car: any = { manufacturer, model };
  if (options) {
    for (const k of Object.keys(options)) car[k] = options[k];
  }
  return car;
}
console.log(buildCar45("Toyota","Corolla",{color:"blue", sunroof:true}));
console.log(buildCar45("Honda","Civic",{color:"red"}));
