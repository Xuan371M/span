import { describe, expect, it } from 'vitest'
import { convert, convertAll, convertWithin, formatValue } from './convert'
import { CATEGORIES, findCategory, findUnit } from './units'
import { type Category } from './types'

function category(id: string): Category {
  const found = findCategory(id)
  if (found === null) {
    throw new Error(`missing category ${id}`)
  }
  return found
}

describe('convert linear length', () => {
  const length = category('length')

  it('converts kilometers to meters', () => {
    expect(convert(1, length, 'km', 'm')).toBe(1000)
  })

  it('converts meters to kilometers the other way', () => {
    expect(convert(1500, length, 'm', 'km')).toBe(1.5)
  })

  it('converts inch to centimeter', () => {
    expect(convert(1, length, 'in', 'cm')).toBeCloseTo(2.54, 10)
  })

  it('converts mile to kilometer', () => {
    expect(convert(1, length, 'mi', 'km')).toBeCloseTo(1.609344, 9)
  })

  it('round trips foot to meter and back', () => {
    const meters = convert(10, length, 'ft', 'm')
    expect(convert(meters, length, 'm', 'ft')).toBeCloseTo(10, 9)
  })
})

describe('convert mass', () => {
  const mass = category('mass')

  it('converts kilogram to pound', () => {
    expect(convert(1, mass, 'kg', 'lb')).toBeCloseTo(2.2046226218, 8)
  })

  it('converts pound to kilogram the other way', () => {
    expect(convert(2.2046226218, mass, 'lb', 'kg')).toBeCloseTo(1, 8)
  })

  it('converts ounce to gram', () => {
    expect(convert(1, mass, 'oz', 'g')).toBeCloseTo(28.349523125, 8)
  })
})

describe('convert volume and cooking', () => {
  const volume = category('volume')
  const cooking = category('cooking')

  it('converts gallon to liter', () => {
    expect(convert(1, volume, 'gal', 'L')).toBeCloseTo(3.785411784, 8)
  })

  it('converts liter to gallon the other way', () => {
    expect(convert(3.785411784, volume, 'L', 'gal')).toBeCloseTo(1, 8)
  })

  it('converts cup to milliliter in cooking', () => {
    expect(convert(1, cooking, 'cup', 'mL')).toBeCloseTo(236.5882365, 6)
  })

  it('converts tablespoon to teaspoon in cooking', () => {
    expect(convert(1, cooking, 'tbsp', 'tsp')).toBeCloseTo(3, 9)
  })
})

describe('convert temperature', () => {
  const temp = category('temperature')

  it('converts 100 C to 212 F', () => {
    expect(convert(100, temp, 'C', 'F')).toBeCloseTo(212, 10)
  })

  it('converts 100 C to 373.15 K', () => {
    expect(convert(100, temp, 'C', 'K')).toBeCloseTo(373.15, 10)
  })

  it('converts 0 C to 32 F', () => {
    expect(convert(0, temp, 'C', 'F')).toBeCloseTo(32, 10)
  })

  it('converts 32 F to 0 C the other way', () => {
    expect(convert(32, temp, 'F', 'C')).toBeCloseTo(0, 10)
  })

  it('converts 212 F to 100 C', () => {
    expect(convert(212, temp, 'F', 'C')).toBeCloseTo(100, 10)
  })

  it('converts 273.15 K to 0 C', () => {
    expect(convert(273.15, temp, 'K', 'C')).toBeCloseTo(0, 10)
  })

  it('converts 373.15 K to 212 F', () => {
    expect(convert(373.15, temp, 'K', 'F')).toBeCloseTo(212, 10)
  })

  it('converts a negative Celsius to Fahrenheit', () => {
    expect(convert(-40, temp, 'C', 'F')).toBeCloseTo(-40, 10)
  })

  it('returns the same value for same unit', () => {
    expect(convert(37, temp, 'C', 'C')).toBe(37)
  })

  it('round trips C to F to K to C', () => {
    const f = convert(36.6, temp, 'C', 'F')
    const k = convert(f, temp, 'F', 'K')
    expect(convert(k, temp, 'K', 'C')).toBeCloseTo(36.6, 9)
  })
})

describe('convert area', () => {
  const area = category('area')

  it('converts hectare to square meter', () => {
    expect(convert(1, area, 'ha', 'm2')).toBe(10000)
  })

  it('converts square foot to square meter', () => {
    expect(convert(1, area, 'ft2', 'm2')).toBeCloseTo(0.09290304, 10)
  })

  it('converts acre to square meter', () => {
    expect(convert(1, area, 'ac', 'm2')).toBeCloseTo(4046.8564224, 6)
  })
})

describe('convert speed', () => {
  const speed = category('speed')

  it('converts kilometer per hour to meter per second', () => {
    expect(convert(36, speed, 'km/h', 'm/s')).toBeCloseTo(10, 9)
  })

  it('converts mile per hour to kilometer per hour', () => {
    expect(convert(60, speed, 'mph', 'km/h')).toBeCloseTo(96.56064, 6)
  })

  it('converts knot to meter per second', () => {
    expect(convert(1, speed, 'kn', 'm/s')).toBeCloseTo(0.5144444444, 8)
  })
})

describe('convert time', () => {
  const time = category('time')

  it('converts hour to second', () => {
    expect(convert(1, time, 'h', 's')).toBe(3600)
  })

  it('converts day to hour', () => {
    expect(convert(1, time, 'd', 'h')).toBe(24)
  })

  it('converts week to day the other way', () => {
    expect(convert(1, time, 'wk', 'd')).toBe(7)
  })
})

describe('convert digital storage', () => {
  const digital = category('digital')

  it('converts kibibyte to byte', () => {
    expect(convert(1, digital, 'KiB', 'B')).toBe(1024)
  })

  it('converts megabyte to byte using decimal', () => {
    expect(convert(1, digital, 'MB', 'B')).toBe(1e6)
  })

  it('converts byte to bit', () => {
    expect(convert(1, digital, 'B', 'b')).toBe(8)
  })

  it('converts gibibyte to mebibyte', () => {
    expect(convert(1, digital, 'GiB', 'MiB')).toBe(1024)
  })
})

describe('convert data rate', () => {
  const datarate = category('datarate')

  it('converts megabit per second to bit per second', () => {
    expect(convert(1, datarate, 'Mbps', 'bps')).toBe(1e6)
  })

  it('converts byte per second to bit per second', () => {
    expect(convert(1, datarate, 'Bps', 'bps')).toBe(8)
  })

  it('converts megabyte per second to megabit per second', () => {
    expect(convert(1, datarate, 'MBps', 'Mbps')).toBe(8)
  })
})

describe('convert pressure', () => {
  const pressure = category('pressure')

  it('converts bar to pascal', () => {
    expect(convert(1, pressure, 'bar', 'Pa')).toBe(100000)
  })

  it('converts atmosphere to pascal', () => {
    expect(convert(1, pressure, 'atm', 'Pa')).toBe(101325)
  })

  it('converts pound per square inch to kilopascal', () => {
    expect(convert(1, pressure, 'psi', 'kPa')).toBeCloseTo(6.894757293, 6)
  })
})

describe('convert energy', () => {
  const energy = category('energy')

  it('converts kilocalorie to joule', () => {
    expect(convert(1, energy, 'kcal', 'J')).toBe(4184)
  })

  it('converts kilowatt hour to joule', () => {
    expect(convert(1, energy, 'kWh', 'J')).toBe(3600000)
  })

  it('converts british thermal unit to joule', () => {
    expect(convert(1, energy, 'BTU', 'J')).toBeCloseTo(1055.05585262, 6)
  })
})

describe('convert power', () => {
  const power = category('power')

  it('converts kilowatt to watt', () => {
    expect(convert(1, power, 'kW', 'W')).toBe(1000)
  })

  it('converts horsepower to watt', () => {
    expect(convert(1, power, 'hp', 'W')).toBeCloseTo(745.6998716, 6)
  })

  it('converts metric horsepower to watt', () => {
    expect(convert(1, power, 'PS', 'W')).toBeCloseTo(735.49875, 6)
  })
})

describe('convert fuel economy as inverse', () => {
  const fuel = category('fuel')

  it('converts liters per 100 km to miles per gallon US', () => {
    expect(convert(10, fuel, 'L/100km', 'mpgUS')).toBeCloseTo(23.521458, 5)
  })

  it('converts miles per gallon US to liters per 100 km', () => {
    expect(convert(30, fuel, 'mpgUS', 'L/100km')).toBeCloseTo(7.840486, 5)
  })

  it('round trips liters per 100 km through miles per gallon', () => {
    const mpg = convert(8.5, fuel, 'L/100km', 'mpgUS')
    expect(convert(mpg, fuel, 'mpgUS', 'L/100km')).toBeCloseTo(8.5, 6)
  })

  it('converts kilometers per liter to liters per 100 km', () => {
    expect(convert(20, fuel, 'km/L', 'L/100km')).toBeCloseTo(5, 9)
  })

  it('returns infinity for zero input on an inverse unit', () => {
    expect(convert(0, fuel, 'mpgUS', 'L/100km')).toBe(Number.POSITIVE_INFINITY)
  })
})

describe('convert angle', () => {
  const angle = category('angle')

  it('converts degree to radian', () => {
    expect(convert(180, angle, 'deg', 'rad')).toBeCloseTo(Math.PI, 10)
  })

  it('converts radian to degree the other way', () => {
    expect(convert(Math.PI, angle, 'rad', 'deg')).toBeCloseTo(180, 9)
  })

  it('converts turn to degree', () => {
    expect(convert(1, angle, 'turn', 'deg')).toBeCloseTo(360, 8)
  })

  it('converts degree to arcminute', () => {
    expect(convert(1, angle, 'deg', 'arcmin')).toBeCloseTo(60, 7)
  })
})

describe('convert edge cases', () => {
  const length = category('length')

  it('returns the value unchanged for the same unit', () => {
    expect(convert(42, length, 'm', 'm')).toBe(42)
  })

  it('returns NaN for an unknown from unit', () => {
    expect(Number.isNaN(convert(1, length, 'zzz', 'm'))).toBe(true)
  })

  it('returns NaN for an unknown to unit', () => {
    expect(Number.isNaN(convert(1, length, 'm', 'zzz'))).toBe(true)
  })

  it('returns NaN for a non finite input', () => {
    expect(Number.isNaN(convert(Number.NaN, length, 'm', 'km'))).toBe(true)
    expect(Number.isNaN(convert(Number.POSITIVE_INFINITY, length, 'm', 'km'))).toBe(true)
  })

  it('handles zero correctly', () => {
    expect(convert(0, length, 'm', 'ft')).toBe(0)
  })

  it('handles negative values', () => {
    expect(convert(-5, length, 'm', 'cm')).toBe(-500)
  })

  it('convertWithin works with explicit units', () => {
    const from = findUnit(length, 'km')
    const to = findUnit(length, 'm')
    expect(from).not.toBeNull()
    expect(to).not.toBeNull()
    if (from !== null && to !== null) {
      expect(convertWithin(2, length, from, to)).toBe(2000)
    }
  })
})

describe('convertAll', () => {
  const length = category('length')

  it('returns one result per unit in the category', () => {
    const results = convertAll(1, length, 'm')
    expect(results.length).toBe(length.units.length)
  })

  it('maps codes and names with converted values', () => {
    const results = convertAll(1, length, 'km')
    const meters = results.find((result) => result.code === 'm')
    const kilometers = results.find((result) => result.code === 'km')
    expect(meters?.value).toBe(1000)
    expect(meters?.name).toBe('Meter')
    expect(kilometers?.value).toBe(1)
  })

  it('returns NaN values for an unknown source unit', () => {
    const results = convertAll(1, length, 'zzz')
    expect(results.every((result) => Number.isNaN(result.value))).toBe(true)
  })

  it('produces a temperature board with offsets', () => {
    const temp = category('temperature')
    const results = convertAll(100, temp, 'C')
    const f = results.find((result) => result.code === 'F')
    const k = results.find((result) => result.code === 'K')
    expect(f?.value).toBeCloseTo(212, 10)
    expect(k?.value).toBeCloseTo(373.15, 10)
  })
})

describe('formatValue', () => {
  it('formats with grouping and trims trailing zeros', () => {
    expect(formatValue(1234.5, 4)).toBe('1,234.5')
  })

  it('rounds to the requested precision', () => {
    expect(formatValue(3.14159265, 2)).toBe('3.14')
    expect(formatValue(3.14159265, 4)).toBe('3.1416')
  })

  it('formats zero as a single digit', () => {
    expect(formatValue(0, 4)).toBe('0')
  })

  it('formats whole numbers without a decimal point', () => {
    expect(formatValue(1000, 4)).toBe('1,000')
  })

  it('returns a dash for non finite input', () => {
    expect(formatValue(Number.NaN, 4)).toBe('-')
    expect(formatValue(Number.POSITIVE_INFINITY, 4)).toBe('-')
  })

  it('uses exponential notation for very small magnitudes', () => {
    expect(formatValue(1e-9, 4)).toBe('1.0000e-9')
  })

  it('uses exponential notation for very large magnitudes', () => {
    expect(formatValue(1e18, 2)).toBe('1.00e+18')
  })

  it('clamps precision into the supported range', () => {
    expect(formatValue(1.23456789, -3)).toBe('1')
    expect(formatValue(1.23456789, 100)).toBe('1.23456789')
  })

  it('never emits a degree glyph for temperature values', () => {
    const text = formatValue(212, 2)
    expect(text.includes(String.fromCharCode(0xb0))).toBe(false)
  })
})

describe('table integrity', () => {
  it('has between 14 and 16 categories', () => {
    expect(CATEGORIES.length).toBeGreaterThanOrEqual(14)
    expect(CATEGORIES.length).toBeLessThanOrEqual(16)
  })

  it('every category has a base unit present in its unit list', () => {
    for (const category of CATEGORIES) {
      expect(findUnit(category, category.baseUnit)).not.toBeNull()
    }
  })

  it('every linear base unit has a factor of one', () => {
    for (const category of CATEGORIES) {
      if (category.kind === 'linear') {
        const base = findUnit(category, category.baseUnit)
        expect(base?.factorToBase).toBe(1)
      }
    }
  })

  it('has unique unit codes within each category', () => {
    for (const category of CATEGORIES) {
      const codes = category.units.map((unit) => unit.code)
      expect(new Set(codes).size).toBe(codes.length)
    }
  })

  it('has unique category ids', () => {
    const ids = CATEGORIES.map((category) => category.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('uses letter only codes for temperature', () => {
    const temp = category('temperature')
    expect(temp.units.map((unit) => unit.code).sort()).toEqual(['C', 'F', 'K'])
  })
})
