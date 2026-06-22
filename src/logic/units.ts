import { type Category, type Unit } from './types'

export const TEMPERATURE_CATEGORY_ID = 'temperature'

export const FUEL_CATEGORY_ID = 'fuel'

export const CATEGORIES: Category[] = [
  {
    id: 'length',
    name: 'Length',
    baseUnit: 'm',
    kind: 'linear',
    units: [
      { code: 'nm', name: 'Nanometer', factorToBase: 1e-9 },
      { code: 'um', name: 'Micrometer', factorToBase: 1e-6 },
      { code: 'mm', name: 'Millimeter', factorToBase: 0.001 },
      { code: 'cm', name: 'Centimeter', factorToBase: 0.01 },
      { code: 'm', name: 'Meter', factorToBase: 1 },
      { code: 'km', name: 'Kilometer', factorToBase: 1000 },
      { code: 'in', name: 'Inch', factorToBase: 0.0254 },
      { code: 'ft', name: 'Foot', factorToBase: 0.3048 },
      { code: 'yd', name: 'Yard', factorToBase: 0.9144 },
      { code: 'mi', name: 'Mile', factorToBase: 1609.344 },
      { code: 'nmi', name: 'Nautical mile', factorToBase: 1852 },
    ],
  },
  {
    id: 'mass',
    name: 'Mass',
    baseUnit: 'kg',
    kind: 'linear',
    units: [
      { code: 'mg', name: 'Milligram', factorToBase: 1e-6 },
      { code: 'g', name: 'Gram', factorToBase: 0.001 },
      { code: 'kg', name: 'Kilogram', factorToBase: 1 },
      { code: 't', name: 'Tonne', factorToBase: 1000 },
      { code: 'oz', name: 'Ounce', factorToBase: 0.028349523125 },
      { code: 'lb', name: 'Pound', factorToBase: 0.45359237 },
      { code: 'st', name: 'Stone', factorToBase: 6.35029318 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    baseUnit: 'L',
    kind: 'linear',
    units: [
      { code: 'mL', name: 'Milliliter', factorToBase: 0.001 },
      { code: 'L', name: 'Liter', factorToBase: 1 },
      { code: 'm3', name: 'Cubic meter', factorToBase: 1000 },
      { code: 'tsp', name: 'Teaspoon (US)', factorToBase: 0.00492892159375 },
      { code: 'tbsp', name: 'Tablespoon (US)', factorToBase: 0.01478676478125 },
      { code: 'floz', name: 'Fluid ounce (US)', factorToBase: 0.0295735295625 },
      { code: 'cup', name: 'Cup (US)', factorToBase: 0.2365882365 },
      { code: 'pt', name: 'Pint (US)', factorToBase: 0.473176473 },
      { code: 'qt', name: 'Quart (US)', factorToBase: 0.946352946 },
      { code: 'gal', name: 'Gallon (US)', factorToBase: 3.785411784 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    baseUnit: 'C',
    kind: 'temperature',
    units: [
      { code: 'C', name: 'Celsius', factorToBase: 1 },
      { code: 'F', name: 'Fahrenheit', factorToBase: 1 },
      { code: 'K', name: 'Kelvin', factorToBase: 1 },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    baseUnit: 'm2',
    kind: 'linear',
    units: [
      { code: 'mm2', name: 'Square millimeter', factorToBase: 1e-6 },
      { code: 'cm2', name: 'Square centimeter', factorToBase: 0.0001 },
      { code: 'm2', name: 'Square meter', factorToBase: 1 },
      { code: 'ha', name: 'Hectare', factorToBase: 10000 },
      { code: 'km2', name: 'Square kilometer', factorToBase: 1e6 },
      { code: 'in2', name: 'Square inch', factorToBase: 0.00064516 },
      { code: 'ft2', name: 'Square foot', factorToBase: 0.09290304 },
      { code: 'yd2', name: 'Square yard', factorToBase: 0.83612736 },
      { code: 'ac', name: 'Acre', factorToBase: 4046.8564224 },
      { code: 'mi2', name: 'Square mile', factorToBase: 2589988.110336 },
    ],
  },
  {
    id: 'speed',
    name: 'Speed',
    baseUnit: 'm/s',
    kind: 'linear',
    units: [
      { code: 'm/s', name: 'Meter per second', factorToBase: 1 },
      { code: 'km/h', name: 'Kilometer per hour', factorToBase: 0.2777777777777778 },
      { code: 'mph', name: 'Mile per hour', factorToBase: 0.44704 },
      { code: 'ft/s', name: 'Foot per second', factorToBase: 0.3048 },
      { code: 'kn', name: 'Knot', factorToBase: 0.5144444444444445 },
    ],
  },
  {
    id: 'time',
    name: 'Time',
    baseUnit: 's',
    kind: 'linear',
    units: [
      { code: 'ns', name: 'Nanosecond', factorToBase: 1e-9 },
      { code: 'us', name: 'Microsecond', factorToBase: 1e-6 },
      { code: 'ms', name: 'Millisecond', factorToBase: 0.001 },
      { code: 's', name: 'Second', factorToBase: 1 },
      { code: 'min', name: 'Minute', factorToBase: 60 },
      { code: 'h', name: 'Hour', factorToBase: 3600 },
      { code: 'd', name: 'Day', factorToBase: 86400 },
      { code: 'wk', name: 'Week', factorToBase: 604800 },
    ],
  },
  {
    id: 'digital',
    name: 'Digital storage',
    baseUnit: 'B',
    kind: 'linear',
    units: [
      { code: 'b', name: 'Bit', factorToBase: 0.125 },
      { code: 'B', name: 'Byte', factorToBase: 1 },
      { code: 'KB', name: 'Kilobyte', factorToBase: 1000 },
      { code: 'MB', name: 'Megabyte', factorToBase: 1e6 },
      { code: 'GB', name: 'Gigabyte', factorToBase: 1e9 },
      { code: 'TB', name: 'Terabyte', factorToBase: 1e12 },
      { code: 'KiB', name: 'Kibibyte', factorToBase: 1024 },
      { code: 'MiB', name: 'Mebibyte', factorToBase: 1048576 },
      { code: 'GiB', name: 'Gibibyte', factorToBase: 1073741824 },
      { code: 'TiB', name: 'Tebibyte', factorToBase: 1099511627776 },
    ],
  },
  {
    id: 'datarate',
    name: 'Data rate',
    baseUnit: 'bps',
    kind: 'linear',
    units: [
      { code: 'bps', name: 'Bit per second', factorToBase: 1 },
      { code: 'kbps', name: 'Kilobit per second', factorToBase: 1000 },
      { code: 'Mbps', name: 'Megabit per second', factorToBase: 1e6 },
      { code: 'Gbps', name: 'Gigabit per second', factorToBase: 1e9 },
      { code: 'Bps', name: 'Byte per second', factorToBase: 8 },
      { code: 'kBps', name: 'Kilobyte per second', factorToBase: 8000 },
      { code: 'MBps', name: 'Megabyte per second', factorToBase: 8e6 },
    ],
  },
  {
    id: 'pressure',
    name: 'Pressure',
    baseUnit: 'Pa',
    kind: 'linear',
    units: [
      { code: 'Pa', name: 'Pascal', factorToBase: 1 },
      { code: 'kPa', name: 'Kilopascal', factorToBase: 1000 },
      { code: 'bar', name: 'Bar', factorToBase: 100000 },
      { code: 'psi', name: 'Pound per square inch', factorToBase: 6894.757293168361 },
      { code: 'atm', name: 'Atmosphere', factorToBase: 101325 },
      { code: 'mmHg', name: 'Millimeter of mercury', factorToBase: 133.322387415 },
      { code: 'inHg', name: 'Inch of mercury', factorToBase: 3386.388640341 },
    ],
  },
  {
    id: 'energy',
    name: 'Energy',
    baseUnit: 'J',
    kind: 'linear',
    units: [
      { code: 'J', name: 'Joule', factorToBase: 1 },
      { code: 'kJ', name: 'Kilojoule', factorToBase: 1000 },
      { code: 'cal', name: 'Calorie', factorToBase: 4.184 },
      { code: 'kcal', name: 'Kilocalorie', factorToBase: 4184 },
      { code: 'Wh', name: 'Watt hour', factorToBase: 3600 },
      { code: 'kWh', name: 'Kilowatt hour', factorToBase: 3600000 },
      { code: 'BTU', name: 'British thermal unit', factorToBase: 1055.05585262 },
      { code: 'ftlb', name: 'Foot pound', factorToBase: 1.3558179483314003 },
    ],
  },
  {
    id: 'power',
    name: 'Power',
    baseUnit: 'W',
    kind: 'linear',
    units: [
      { code: 'W', name: 'Watt', factorToBase: 1 },
      { code: 'kW', name: 'Kilowatt', factorToBase: 1000 },
      { code: 'MW', name: 'Megawatt', factorToBase: 1e6 },
      { code: 'hp', name: 'Horsepower', factorToBase: 745.6998715822702 },
      { code: 'PS', name: 'Metric horsepower', factorToBase: 735.49875 },
      { code: 'BTU/h', name: 'BTU per hour', factorToBase: 0.2930710701722222 },
    ],
  },
  {
    id: 'fuel',
    name: 'Fuel economy',
    baseUnit: 'km/L',
    kind: 'linear',
    units: [
      { code: 'km/L', name: 'Kilometers per liter', factorToBase: 1 },
      { code: 'mpgUS', name: 'Miles per gallon (US)', factorToBase: 0.4251437074976 },
      { code: 'mpgUK', name: 'Miles per gallon (UK)', factorToBase: 0.3540060019841 },
      { code: 'L/100km', name: 'Liters per 100 km', factorToBase: 100, inverse: true },
    ],
  },
  {
    id: 'cooking',
    name: 'Cooking',
    baseUnit: 'mL',
    kind: 'linear',
    units: [
      { code: 'tsp', name: 'Teaspoon (US)', factorToBase: 4.92892159375 },
      { code: 'tbsp', name: 'Tablespoon (US)', factorToBase: 14.78676478125 },
      { code: 'floz', name: 'Fluid ounce (US)', factorToBase: 29.5735295625 },
      { code: 'cup', name: 'Cup (US)', factorToBase: 236.5882365 },
      { code: 'pt', name: 'Pint (US)', factorToBase: 473.176473 },
      { code: 'qt', name: 'Quart (US)', factorToBase: 946.352946 },
      { code: 'mL', name: 'Milliliter', factorToBase: 1 },
      { code: 'L', name: 'Liter', factorToBase: 1000 },
    ],
  },
  {
    id: 'angle',
    name: 'Angle',
    baseUnit: 'rad',
    kind: 'linear',
    units: [
      { code: 'rad', name: 'Radian', factorToBase: 1 },
      { code: 'deg', name: 'Degree', factorToBase: 0.017453292519943295 },
      { code: 'grad', name: 'Gradian', factorToBase: 0.015707963267948967 },
      { code: 'arcmin', name: 'Arcminute', factorToBase: 0.0002908882086657216 },
      { code: 'arcsec', name: 'Arcsecond', factorToBase: 0.00000484813681109536 },
      { code: 'turn', name: 'Turn', factorToBase: 6.283185307179586 },
    ],
  },
]

export function findCategory(categoryId: string): Category | null {
  return CATEGORIES.find((category) => category.id === categoryId) ?? null
}

export function findUnit(category: Category, code: string): Unit | null {
  return category.units.find((unit) => unit.code === code) ?? null
}

export function findUnitInCategoryId(categoryId: string, code: string): Unit | null {
  const category = findCategory(categoryId)
  if (category === null) {
    return null
  }
  return findUnit(category, code)
}

export function categoryOf(code: string): Category | null {
  for (const category of CATEGORIES) {
    if (findUnit(category, code) !== null) {
      return category
    }
  }
  return null
}
