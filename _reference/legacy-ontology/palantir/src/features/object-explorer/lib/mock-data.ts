import type {
  ObjectDetail,
  ObjectSearchResult,
  ObjectType,
  OntologyGroup
} from './types';

type ObjectTypeDetailProperty = {
  name: string;
  type: string;
  description: string;
};

type ObjectTypeDetail = {
  type: string;
  objectCount: number;
  properties: ObjectTypeDetailProperty[];
  sampleObjects: Array<Record<string, string | number>>;
};

export const explorerOntologyGroups: OntologyGroup[] = [
  { id: 'ontologize', name: 'OntologizeRe', count: 9 },
  { id: 'dining', name: 'Theme Park Dining', count: 3 },
  { id: 'supply', name: '[Reference] Supply Chain', count: 7 }
];

export const explorerObjectTypes: ObjectType[] = [
  { id: 'oft_airport', name: '[Gena] [OFT] Airport', count: 4300 },
  { id: 'oft_airline', name: '[Gena] [OFT] Airline', count: 481 },
  { id: 'oft_aircraft', name: '[Gena] [OFT] Aircraft', count: 291000 },
  { id: 'oft_route', name: '[Gena] [OFT] Route', count: 9500 },
  { id: 'oft_runway', name: '[Gena] [OFT] Runway', count: 7500 },
  { id: 'oft_flight', name: '[Gena] [OFT] Flight', count: 0 }
];

export const discoverObjectTypeRows = [
  {
    id: 'policy-definition',
    name: '[Reinsurance] Policy Definition',
    applications: '0 apps',
    activeUsers: 5,
    objects: 32
  },
  {
    id: 'claim',
    name: '[Reinsurance] Claim',
    applications: '0 apps',
    activeUsers: 5,
    objects: 126
  },
  {
    id: 'policy-renewal',
    name: '[Reinsurance] Policy Renewal',
    applications: '0 apps',
    activeUsers: 5,
    objects: 665
  },
  {
    id: 'customer',
    name: '[Reinsurance] Customer',
    applications: '0 apps',
    activeUsers: 5,
    objects: 4000
  },
  {
    id: 'premium-payment',
    name: '[Reinsurance] Premium Payment',
    applications: '0 apps',
    activeUsers: 5,
    objects: 6000
  },
  {
    id: 'premium',
    name: '[Reinsurance] Premium',
    applications: '0 apps',
    activeUsers: 5,
    objects: 1000
  },
  {
    id: 'policy',
    name: '[Reinsurance] Policy',
    applications: '0 apps',
    activeUsers: 5,
    objects: 1000
  },
  {
    id: 'lob',
    name: '[Reinsurance] Line of Business',
    applications: '0 apps',
    activeUsers: 4,
    objects: 6
  }
] as const;

export const relevantCards = [
  {
    id: 'wo',
    title: '[Reference] Work Order',
    subtitle: 'Object Type',
    detail: '136 objects'
  },
  {
    id: 'work-order-2',
    title: 'ea58f4ef-3bae-4a35-9ec5-35049cca4...',
    subtitle: 'Object · [Reference] Work Order',
    detail: '—'
  },
  {
    id: 'work-order-3',
    title: 'W0035186',
    subtitle: 'Object · [Reference] Work Order',
    detail: '—'
  },
  {
    id: 'order-pdf',
    title: 'Order PDF',
    subtitle: 'Object Type',
    detail: '2 objects'
  }
] as const;

export const objectSearchResults: ObjectSearchResult[] = [
  {
    id: 'fresh-air-inc',
    name: 'Fresh Air Inc',
    type: '[Gena] [OFT] Airline',
    subtitle: 'Callsign: FRESH AIR · Carrier Name: Fresh Air Inc · IATA: FA'
  },
  {
    id: 'air-europa',
    name: 'Air Europa',
    type: '[Gena] [OFT] Airline',
    subtitle: 'Carrier Name: Air Europa'
  },
  {
    id: 'endeavor',
    name: 'Endeavor Air Inc.',
    type: '[Gena] [OFT] Airline',
    subtitle: 'Carrier Name: Endeavor Air Inc.'
  },
  {
    id: 'horizon',
    name: 'Horizon Air',
    type: '[Gena] [OFT] Airline',
    subtitle: 'Carrier Name: Horizon Air'
  },
  {
    id: 'wow',
    name: 'WOW Air ehf',
    type: '[Gena] [OFT] Airline',
    subtitle: 'Carrier Name: WOW Air ehf'
  }
];

const freshAirDetail: ObjectDetail = {
  id: 'fresh-air-inc',
  name: 'Fresh Air Inc',
  type: '[Gena] [OFT] Airline',
  star: true,
  summary: [
    { label: 'Carrier Name', value: 'Fresh Air Inc' },
    { label: 'IATA', value: 'FA' },
    { label: 'World Area', value: 'United States' }
  ],
  properties: [
    { key: 'Alias', value: 'No value' },
    { key: 'BTS Airline Id', value: '22121' },
    { key: 'Callsign', value: 'FRESH AIR' },
    { key: 'Carrier Code Start Date', value: 'Jul 1, 2015' },
    {
      key: 'Carrier Group Description',
      value:
        'National Carriers (carriers with annual revenue over $100 million to $1 billion)'
    },
    { key: 'Common Name', value: 'Fresh Air' },
    { key: 'IATA', value: 'FA' },
    { key: 'ICAO', value: 'FRS' },
    { key: 'Region', value: 'Domestic' },
    { key: 'WAC', value: '10' },
    { key: 'World Area Code Description', value: 'United States' }
  ],
  linkTabs: [
    {
      id: 'aircraft-fleet',
      label: 'Aircraft Fleet',
      objectTypeLabel: '[Gena] [OFT] Aircraft',
      count: 110,
      view: 'table',
      columns: [
        { key: '__icon', label: '' },
        { key: 'title', label: 'Title' },
        { key: 'manufacturer', label: 'Manufacturer' },
        { key: 'model', label: 'Model' },
        { key: 'aircraftType', label: 'Aircraft Type' },
        { key: 'manufactureYear', label: 'Manufacture Year' },
        { key: 'tailNumber', label: 'Tail Number' },
        { key: 'engineManufacturer', label: 'Engine Manufacturer' },
        { key: 'maxSeats', label: 'Max Seats' }
      ],
      items: [
        {
          title: 'N581NN',
          manufacturer: 'BOMBARDIER INC',
          model: 'CL-600-2D24',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2015,
          tailNumber: 'N581NN',
          engineManufacturer: 'GE',
          maxSeats: 95
        },
        {
          title: 'N563NN',
          manufacturer: 'BOMBARDIER INC',
          model: 'CL-600-2D24',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2015,
          tailNumber: 'N563NN',
          engineManufacturer: 'GE',
          maxSeats: 95
        },
        {
          title: 'N592NN',
          manufacturer: 'BOMBARDIER INC',
          model: 'CL-600-2D24',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2016,
          tailNumber: 'N592NN',
          engineManufacturer: 'GE',
          maxSeats: 95
        },
        {
          title: 'N508AE',
          manufacturer: 'BOMBARDIER INC',
          model: 'CL-600-2C10',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2002,
          tailNumber: 'N508AE',
          engineManufacturer: 'GE',
          maxSeats: 80
        },
        {
          title: 'N521AE',
          manufacturer: 'BOMBARDIER INC',
          model: 'CL-600-2C10',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2004,
          tailNumber: 'N521AE',
          engineManufacturer: 'GE',
          maxSeats: 80
        }
      ]
    },
    {
      id: 'routes',
      label: 'Routes',
      objectTypeLabel: '[Gena] [OFT] Route',
      count: 320,
      view: 'list',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'distance', label: 'Distance' }
      ],
      items: [
        {
          title: 'FA-CLT-ILM',
          origin: 'CLT',
          destination: 'ILM',
          distance: 157
        },
        {
          title: 'FA-CLT-TUL',
          origin: 'CLT',
          destination: 'TUL',
          distance: 633
        },
        {
          title: 'FA-TUL-CLT',
          origin: 'TUL',
          destination: 'CLT',
          distance: 633
        },
        {
          title: 'FA-AVL-DCA',
          origin: 'AVL',
          destination: 'DCA',
          distance: 376
        },
        {
          title: 'FA-CAK-CLT',
          origin: 'CAK',
          destination: 'CLT',
          distance: 416
        }
      ]
    }
  ]
};

const airEuropaDetail: ObjectDetail = {
  id: 'air-europa',
  name: 'Air Europa',
  type: '[Gena] [OFT] Airline',
  summary: [
    { label: 'Carrier Name', value: 'Air Europa' },
    { label: 'IATA', value: 'UX' },
    { label: 'World Area', value: 'Europe' }
  ],
  properties: [
    { key: 'Alias', value: 'No value' },
    { key: 'BTS Airline Id', value: '20366' },
    { key: 'Callsign', value: 'EUROPA' },
    { key: 'Carrier Code Start Date', value: 'Jul 1, 1993' },
    {
      key: 'Carrier Group Description',
      value: 'National Carriers (over $100M annual revenue)'
    },
    { key: 'Common Name', value: 'Air Europa' },
    { key: 'IATA', value: 'UX' },
    { key: 'ICAO', value: 'AEA' },
    { key: 'Region', value: 'International' },
    { key: 'WAC', value: '482' },
    { key: 'World Area Code Description', value: 'Europe' }
  ],
  linkTabs: [
    {
      id: 'aircraft-fleet',
      label: 'Aircraft Fleet',
      objectTypeLabel: '[Gena] [OFT] Aircraft',
      count: 62,
      view: 'table',
      columns: [
        { key: '__icon', label: '' },
        { key: 'title', label: 'Title' },
        { key: 'manufacturer', label: 'Manufacturer' },
        { key: 'model', label: 'Model' },
        { key: 'aircraftType', label: 'Aircraft Type' },
        { key: 'manufactureYear', label: 'Manufacture Year' },
        { key: 'tailNumber', label: 'Tail Number' },
        { key: 'engineManufacturer', label: 'Engine Manufacturer' },
        { key: 'maxSeats', label: 'Max Seats' }
      ],
      items: [
        {
          title: 'EC-MFP',
          manufacturer: 'AIRBUS',
          model: 'A330-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2016,
          tailNumber: 'EC-MFP',
          engineManufacturer: 'RR',
          maxSeats: 284
        },
        {
          title: 'EC-LFS',
          manufacturer: 'AIRBUS',
          model: 'A320-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2014,
          tailNumber: 'EC-LFS',
          engineManufacturer: 'CFM',
          maxSeats: 180
        },
        {
          title: 'EC-LPQ',
          manufacturer: 'AIRBUS',
          model: 'A321-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2017,
          tailNumber: 'EC-LPQ',
          engineManufacturer: 'CFM',
          maxSeats: 220
        }
      ]
    },
    {
      id: 'routes',
      label: 'Routes',
      objectTypeLabel: '[Gena] [OFT] Route',
      count: 180,
      view: 'list',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'distance', label: 'Distance' }
      ],
      items: [
        {
          title: 'UX-MAD-BCN',
          origin: 'MAD',
          destination: 'BCN',
          distance: 314
        },
        {
          title: 'UX-MAD-LIS',
          origin: 'MAD',
          destination: 'LIS',
          distance: 312
        },
        {
          title: 'UX-MAD-PMI',
          origin: 'MAD',
          destination: 'PMI',
          distance: 338
        }
      ]
    }
  ]
};

const endeavorDetail: ObjectDetail = {
  id: 'endeavor',
  name: 'Endeavor Air Inc.',
  type: '[Gena] [OFT] Airline',
  summary: [
    { label: 'Carrier Name', value: 'Endeavor Air Inc.' },
    { label: 'IATA', value: '9E' },
    { label: 'World Area', value: 'United States' }
  ],
  properties: [
    { key: 'Alias', value: 'No value' },
    { key: 'BTS Airline Id', value: '20479' },
    { key: 'Callsign', value: 'ENDEAVOR' },
    { key: 'Carrier Code Start Date', value: 'Aug 1, 2013' },
    {
      key: 'Carrier Group Description',
      value: 'National Carriers (over $100M annual revenue)'
    },
    { key: 'Common Name', value: 'Endeavor Air' },
    { key: 'IATA', value: '9E' },
    { key: 'ICAO', value: 'EDV' },
    { key: 'Region', value: 'Domestic' },
    { key: 'WAC', value: '10' },
    { key: 'World Area Code Description', value: 'United States' }
  ],
  linkTabs: [
    {
      id: 'aircraft-fleet',
      label: 'Aircraft Fleet',
      objectTypeLabel: '[Gena] [OFT] Aircraft',
      count: 130,
      view: 'table',
      columns: [
        { key: '__icon', label: '' },
        { key: 'title', label: 'Title' },
        { key: 'manufacturer', label: 'Manufacturer' },
        { key: 'model', label: 'Model' },
        { key: 'aircraftType', label: 'Aircraft Type' },
        { key: 'manufactureYear', label: 'Manufacture Year' },
        { key: 'tailNumber', label: 'Tail Number' },
        { key: 'engineManufacturer', label: 'Engine Manufacturer' },
        { key: 'maxSeats', label: 'Max Seats' }
      ],
      items: [
        {
          title: 'N905XJ',
          manufacturer: 'BOMBARDIER INC',
          model: 'CRJ-900',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2018,
          tailNumber: 'N905XJ',
          engineManufacturer: 'GE',
          maxSeats: 76
        },
        {
          title: 'N8772D',
          manufacturer: 'BOMBARDIER INC',
          model: 'CRJ-700',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2011,
          tailNumber: 'N8772D',
          engineManufacturer: 'GE',
          maxSeats: 70
        },
        {
          title: 'N841MD',
          manufacturer: 'BOMBARDIER INC',
          model: 'CRJ-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2004,
          tailNumber: 'N841MD',
          engineManufacturer: 'GE',
          maxSeats: 50
        }
      ]
    },
    {
      id: 'routes',
      label: 'Routes',
      objectTypeLabel: '[Gena] [OFT] Route',
      count: 240,
      view: 'list',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'distance', label: 'Distance' }
      ],
      items: [
        {
          title: '9E-JFK-ROC',
          origin: 'JFK',
          destination: 'ROC',
          distance: 264
        },
        {
          title: '9E-DTW-MSP',
          origin: 'DTW',
          destination: 'MSP',
          distance: 528
        },
        {
          title: '9E-ATL-BNA',
          origin: 'ATL',
          destination: 'BNA',
          distance: 214
        }
      ]
    }
  ]
};

const horizonDetail: ObjectDetail = {
  id: 'horizon',
  name: 'Horizon Air',
  type: '[Gena] [OFT] Airline',
  summary: [
    { label: 'Carrier Name', value: 'Horizon Air' },
    { label: 'IATA', value: 'QX' },
    { label: 'World Area', value: 'United States' }
  ],
  properties: [
    { key: 'Alias', value: 'Horizon' },
    { key: 'BTS Airline Id', value: '20235' },
    { key: 'Callsign', value: 'HORIZON AIR' },
    { key: 'Carrier Code Start Date', value: 'Sep 1, 1981' },
    {
      key: 'Carrier Group Description',
      value: 'National Carriers (over $100M annual revenue)'
    },
    { key: 'Common Name', value: 'Horizon Air' },
    { key: 'IATA', value: 'QX' },
    { key: 'ICAO', value: 'QXE' },
    { key: 'Region', value: 'Domestic' },
    { key: 'WAC', value: '10' },
    { key: 'World Area Code Description', value: 'United States' }
  ],
  linkTabs: [
    {
      id: 'aircraft-fleet',
      label: 'Aircraft Fleet',
      objectTypeLabel: '[Gena] [OFT] Aircraft',
      count: 52,
      view: 'table',
      columns: [
        { key: '__icon', label: '' },
        { key: 'title', label: 'Title' },
        { key: 'manufacturer', label: 'Manufacturer' },
        { key: 'model', label: 'Model' },
        { key: 'aircraftType', label: 'Aircraft Type' },
        { key: 'manufactureYear', label: 'Manufacture Year' },
        { key: 'tailNumber', label: 'Tail Number' },
        { key: 'engineManufacturer', label: 'Engine Manufacturer' },
        { key: 'maxSeats', label: 'Max Seats' }
      ],
      items: [
        {
          title: 'N223QX',
          manufacturer: 'EMBRAER',
          model: 'ERJ-175',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2017,
          tailNumber: 'N223QX',
          engineManufacturer: 'GE',
          maxSeats: 76
        },
        {
          title: 'N642QX',
          manufacturer: 'BOMBARDIER INC',
          model: 'Q400',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2015,
          tailNumber: 'N642QX',
          engineManufacturer: 'PW',
          maxSeats: 76
        },
        {
          title: 'N421QX',
          manufacturer: 'BOMBARDIER INC',
          model: 'Q400',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2013,
          tailNumber: 'N421QX',
          engineManufacturer: 'PW',
          maxSeats: 76
        }
      ]
    },
    {
      id: 'routes',
      label: 'Routes',
      objectTypeLabel: '[Gena] [OFT] Route',
      count: 160,
      view: 'list',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'distance', label: 'Distance' }
      ],
      items: [
        {
          title: 'QX-SEA-PDX',
          origin: 'SEA',
          destination: 'PDX',
          distance: 129
        },
        {
          title: 'QX-SEA-BOI',
          origin: 'SEA',
          destination: 'BOI',
          distance: 397
        },
        {
          title: 'QX-PDX-SFO',
          origin: 'PDX',
          destination: 'SFO',
          distance: 551
        }
      ]
    }
  ]
};

const wowDetail: ObjectDetail = {
  id: 'wow',
  name: 'WOW Air ehf',
  type: '[Gena] [OFT] Airline',
  summary: [
    { label: 'Carrier Name', value: 'WOW Air ehf' },
    { label: 'IATA', value: 'WW' },
    { label: 'World Area', value: 'Europe' }
  ],
  properties: [
    { key: 'Alias', value: 'WOW Air' },
    { key: 'BTS Airline Id', value: '21021' },
    { key: 'Callsign', value: 'WOW AIR' },
    { key: 'Carrier Code Start Date', value: 'Mar 1, 2012' },
    {
      key: 'Carrier Group Description',
      value: 'Small Carriers (under $100M annual revenue)'
    },
    { key: 'Common Name', value: 'WOW Air' },
    { key: 'IATA', value: 'WW' },
    { key: 'ICAO', value: 'WOW' },
    { key: 'Region', value: 'International' },
    { key: 'WAC', value: '482' },
    { key: 'World Area Code Description', value: 'Europe' }
  ],
  linkTabs: [
    {
      id: 'aircraft-fleet',
      label: 'Aircraft Fleet',
      objectTypeLabel: '[Gena] [OFT] Aircraft',
      count: 10,
      view: 'table',
      columns: [
        { key: '__icon', label: '' },
        { key: 'title', label: 'Title' },
        { key: 'manufacturer', label: 'Manufacturer' },
        { key: 'model', label: 'Model' },
        { key: 'aircraftType', label: 'Aircraft Type' },
        { key: 'manufactureYear', label: 'Manufacture Year' },
        { key: 'tailNumber', label: 'Tail Number' },
        { key: 'engineManufacturer', label: 'Engine Manufacturer' },
        { key: 'maxSeats', label: 'Max Seats' }
      ],
      items: [
        {
          title: 'TF-DLH',
          manufacturer: 'AIRBUS',
          model: 'A321-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2015,
          tailNumber: 'TF-DLH',
          engineManufacturer: 'CFM',
          maxSeats: 220
        },
        {
          title: 'TF-NEO',
          manufacturer: 'AIRBUS',
          model: 'A320-200',
          aircraftType: 'Fixed wing multi engine',
          manufactureYear: 2013,
          tailNumber: 'TF-NEO',
          engineManufacturer: 'CFM',
          maxSeats: 180
        }
      ]
    },
    {
      id: 'routes',
      label: 'Routes',
      objectTypeLabel: '[Gena] [OFT] Route',
      count: 90,
      view: 'list',
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'distance', label: 'Distance' }
      ],
      items: [
        {
          title: 'WW-KEF-CDG',
          origin: 'KEF',
          destination: 'CDG',
          distance: 1385
        },
        {
          title: 'WW-KEF-LGW',
          origin: 'KEF',
          destination: 'LGW',
          distance: 1191
        },
        {
          title: 'WW-KEF-AMS',
          origin: 'KEF',
          destination: 'AMS',
          distance: 1250
        }
      ]
    }
  ]
};

type AircraftObject = {
  id: string;
  manufacturer: string;
  model: string;
  aircraftType: string;
  manufactureYear: number;
  tailNumber: string;
  engineManufacturer: string;
  maxSeats: number;
};

const aircraftObjects: AircraftObject[] = [
  {
    id: 'N581NN',
    manufacturer: 'BOMBARDIER INC',
    model: 'CL-600-2D24',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2015,
    tailNumber: 'N581NN',
    engineManufacturer: 'GE',
    maxSeats: 95
  },
  {
    id: 'N563NN',
    manufacturer: 'BOMBARDIER INC',
    model: 'CL-600-2D24',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2015,
    tailNumber: 'N563NN',
    engineManufacturer: 'GE',
    maxSeats: 95
  },
  {
    id: 'N592NN',
    manufacturer: 'BOMBARDIER INC',
    model: 'CL-600-2D24',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2016,
    tailNumber: 'N592NN',
    engineManufacturer: 'GE',
    maxSeats: 95
  },
  {
    id: 'N508AE',
    manufacturer: 'BOMBARDIER INC',
    model: 'CL-600-2C10',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2002,
    tailNumber: 'N508AE',
    engineManufacturer: 'GE',
    maxSeats: 80
  },
  {
    id: 'N521AE',
    manufacturer: 'BOMBARDIER INC',
    model: 'CL-600-2C10',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2004,
    tailNumber: 'N521AE',
    engineManufacturer: 'GE',
    maxSeats: 80
  },
  {
    id: 'EC-MFP',
    manufacturer: 'AIRBUS',
    model: 'A330-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2016,
    tailNumber: 'EC-MFP',
    engineManufacturer: 'RR',
    maxSeats: 284
  },
  {
    id: 'EC-LFS',
    manufacturer: 'AIRBUS',
    model: 'A320-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2014,
    tailNumber: 'EC-LFS',
    engineManufacturer: 'CFM',
    maxSeats: 180
  },
  {
    id: 'EC-LPQ',
    manufacturer: 'AIRBUS',
    model: 'A321-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2017,
    tailNumber: 'EC-LPQ',
    engineManufacturer: 'CFM',
    maxSeats: 220
  },
  {
    id: 'N905XJ',
    manufacturer: 'BOMBARDIER INC',
    model: 'CRJ-900',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2018,
    tailNumber: 'N905XJ',
    engineManufacturer: 'GE',
    maxSeats: 76
  },
  {
    id: 'N8772D',
    manufacturer: 'BOMBARDIER INC',
    model: 'CRJ-700',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2011,
    tailNumber: 'N8772D',
    engineManufacturer: 'GE',
    maxSeats: 70
  },
  {
    id: 'N841MD',
    manufacturer: 'BOMBARDIER INC',
    model: 'CRJ-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2004,
    tailNumber: 'N841MD',
    engineManufacturer: 'GE',
    maxSeats: 50
  },
  {
    id: 'N223QX',
    manufacturer: 'EMBRAER',
    model: 'ERJ-175',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2017,
    tailNumber: 'N223QX',
    engineManufacturer: 'GE',
    maxSeats: 76
  },
  {
    id: 'N642QX',
    manufacturer: 'BOMBARDIER INC',
    model: 'Q400',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2015,
    tailNumber: 'N642QX',
    engineManufacturer: 'PW',
    maxSeats: 76
  },
  {
    id: 'N421QX',
    manufacturer: 'BOMBARDIER INC',
    model: 'Q400',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2013,
    tailNumber: 'N421QX',
    engineManufacturer: 'PW',
    maxSeats: 76
  },
  {
    id: 'TF-DLH',
    manufacturer: 'AIRBUS',
    model: 'A321-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2015,
    tailNumber: 'TF-DLH',
    engineManufacturer: 'CFM',
    maxSeats: 220
  },
  {
    id: 'TF-NEO',
    manufacturer: 'AIRBUS',
    model: 'A320-200',
    aircraftType: 'Fixed wing multi engine',
    manufactureYear: 2013,
    tailNumber: 'TF-NEO',
    engineManufacturer: 'CFM',
    maxSeats: 180
  }
];

type RouteObject = {
  id: string;
  origin: string;
  destination: string;
  distance: number;
};

const routeObjects: RouteObject[] = [
  { id: 'FA-CLT-ILM', origin: 'CLT', destination: 'ILM', distance: 157 },
  { id: 'FA-CLT-TUL', origin: 'CLT', destination: 'TUL', distance: 633 },
  { id: 'FA-TUL-CLT', origin: 'TUL', destination: 'CLT', distance: 633 },
  { id: 'FA-AVL-DCA', origin: 'AVL', destination: 'DCA', distance: 376 },
  { id: 'FA-CAK-CLT', origin: 'CAK', destination: 'CLT', distance: 416 },
  { id: 'UX-MAD-BCN', origin: 'MAD', destination: 'BCN', distance: 314 },
  { id: 'UX-MAD-LIS', origin: 'MAD', destination: 'LIS', distance: 312 },
  { id: 'UX-MAD-PMI', origin: 'MAD', destination: 'PMI', distance: 338 },
  { id: '9E-JFK-ROC', origin: 'JFK', destination: 'ROC', distance: 264 },
  { id: '9E-DTW-MSP', origin: 'DTW', destination: 'MSP', distance: 528 },
  { id: '9E-ATL-BNA', origin: 'ATL', destination: 'BNA', distance: 214 },
  { id: 'QX-SEA-PDX', origin: 'SEA', destination: 'PDX', distance: 129 },
  { id: 'QX-SEA-BOI', origin: 'SEA', destination: 'BOI', distance: 397 },
  { id: 'QX-PDX-SFO', origin: 'PDX', destination: 'SFO', distance: 551 },
  { id: 'WW-KEF-CDG', origin: 'KEF', destination: 'CDG', distance: 1385 },
  { id: 'WW-KEF-LGW', origin: 'KEF', destination: 'LGW', distance: 1191 },
  { id: 'WW-KEF-AMS', origin: 'KEF', destination: 'AMS', distance: 1250 }
];

const makeAircraftDetail = (aircraft: AircraftObject): ObjectDetail => ({
  id: aircraft.id,
  name: aircraft.tailNumber,
  type: '[Gena] [OFT] Aircraft',
  summary: [
    { label: 'Tail Number', value: aircraft.tailNumber },
    { label: 'Manufacturer', value: aircraft.manufacturer },
    { label: 'Model', value: aircraft.model }
  ],
  properties: [
    { key: 'Tail Number', value: aircraft.tailNumber },
    { key: 'Manufacturer', value: aircraft.manufacturer },
    { key: 'Model', value: aircraft.model },
    { key: 'Aircraft Type', value: aircraft.aircraftType },
    { key: 'Manufacture Year', value: String(aircraft.manufactureYear) },
    { key: 'Engine Manufacturer', value: aircraft.engineManufacturer },
    { key: 'Max Seats', value: String(aircraft.maxSeats) }
  ],
  linkTabs: []
});

const makeRouteDetail = (route: RouteObject): ObjectDetail => ({
  id: route.id,
  name: route.id,
  type: '[Gena] [OFT] Route',
  summary: [
    { label: 'Origin', value: route.origin },
    { label: 'Destination', value: route.destination },
    { label: 'Distance', value: `${route.distance} mi` }
  ],
  properties: [
    { key: 'Title', value: route.id },
    { key: 'Origin', value: route.origin },
    { key: 'Destination', value: route.destination },
    { key: 'Distance', value: String(route.distance) }
  ],
  linkTabs: []
});

const aircraftDetails = Object.fromEntries(
  aircraftObjects.map((aircraft) => [aircraft.id, makeAircraftDetail(aircraft)])
);

const routeDetails = Object.fromEntries(
  routeObjects.map((route) => [route.id, makeRouteDetail(route)])
);

export const objectTypeDetailsByName: Record<string, ObjectTypeDetail> = {
  '[Gena] [OFT] Airline': {
    type: '[Gena] [OFT] Airline',
    objectCount: 481,
    properties: [
      {
        name: 'Carrier Name',
        type: 'String',
        description: 'Legal or marketing airline name'
      },
      {
        name: 'IATA',
        type: 'String',
        description: 'Two-letter IATA designator'
      },
      {
        name: 'ICAO',
        type: 'String',
        description: 'Three-letter ICAO designator'
      },
      { name: 'Callsign', type: 'String', description: 'ATC callsign' },
      {
        name: 'Region',
        type: 'String',
        description: 'Domestic or international region'
      },
      { name: 'WAC', type: 'Number', description: 'World area code' },
      {
        name: 'World Area Code Description',
        type: 'String',
        description: 'World area name'
      },
      {
        name: 'Carrier Group Description',
        type: 'String',
        description: 'Revenue group classification'
      },
      {
        name: 'Carrier Code Start Date',
        type: 'Date',
        description: 'Initial certificate date'
      }
    ],
    sampleObjects: [
      {
        'Carrier Name': 'Fresh Air Inc',
        IATA: 'FA',
        ICAO: 'FRS',
        Callsign: 'FRESH AIR',
        Region: 'Domestic',
        WAC: '10',
        'World Area Code Description': 'United States',
        'Carrier Group Description':
          'National Carriers (over $100M annual revenue)',
        'Carrier Code Start Date': 'Jul 1, 2015'
      },
      {
        'Carrier Name': 'Air Europa',
        IATA: 'UX',
        ICAO: 'AEA',
        Callsign: 'EUROPA',
        Region: 'International',
        WAC: '482',
        'World Area Code Description': 'Europe',
        'Carrier Group Description':
          'National Carriers (over $100M annual revenue)',
        'Carrier Code Start Date': 'Jul 1, 1993'
      },
      {
        'Carrier Name': 'Endeavor Air Inc.',
        IATA: '9E',
        ICAO: 'EDV',
        Callsign: 'ENDEAVOR',
        Region: 'Domestic',
        WAC: '10',
        'World Area Code Description': 'United States',
        'Carrier Group Description':
          'National Carriers (over $100M annual revenue)',
        'Carrier Code Start Date': 'Aug 1, 2013'
      },
      {
        'Carrier Name': 'Horizon Air',
        IATA: 'QX',
        ICAO: 'QXE',
        Callsign: 'HORIZON AIR',
        Region: 'Domestic',
        WAC: '10',
        'World Area Code Description': 'United States',
        'Carrier Group Description':
          'National Carriers (over $100M annual revenue)',
        'Carrier Code Start Date': 'Sep 1, 1981'
      },
      {
        'Carrier Name': 'WOW Air ehf',
        IATA: 'WW',
        ICAO: 'WOW',
        Callsign: 'WOW AIR',
        Region: 'International',
        WAC: '482',
        'World Area Code Description': 'Europe',
        'Carrier Group Description':
          'Small Carriers (under $100M annual revenue)',
        'Carrier Code Start Date': 'Mar 1, 2012'
      }
    ]
  },
  '[Gena] [OFT] Aircraft': {
    type: '[Gena] [OFT] Aircraft',
    objectCount: 291000,
    properties: [
      {
        name: 'Tail Number',
        type: 'String',
        description: 'Aircraft registration'
      },
      {
        name: 'Manufacturer',
        type: 'String',
        description: 'Aircraft manufacturer'
      },
      { name: 'Model', type: 'String', description: 'Model designation' },
      { name: 'Aircraft Type', type: 'String', description: 'Type category' },
      { name: 'Manufacture Year', type: 'Number', description: 'Year built' },
      {
        name: 'Engine Manufacturer',
        type: 'String',
        description: 'Engine OEM'
      },
      {
        name: 'Max Seats',
        type: 'Number',
        description: 'Certified seat capacity'
      }
    ],
    sampleObjects: aircraftObjects.map((aircraft) => ({
      'Tail Number': aircraft.tailNumber,
      Manufacturer: aircraft.manufacturer,
      Model: aircraft.model,
      'Aircraft Type': aircraft.aircraftType,
      'Manufacture Year': aircraft.manufactureYear,
      'Engine Manufacturer': aircraft.engineManufacturer,
      'Max Seats': aircraft.maxSeats
    }))
  },
  '[Gena] [OFT] Route': {
    type: '[Gena] [OFT] Route',
    objectCount: 9500,
    properties: [
      { name: 'Title', type: 'String', description: 'Route identifier' },
      { name: 'Origin', type: 'String', description: 'Origin airport code' },
      {
        name: 'Destination',
        type: 'String',
        description: 'Destination airport code'
      },
      { name: 'Distance', type: 'Number', description: 'Distance in miles' }
    ],
    sampleObjects: routeObjects.map((route) => ({
      Title: route.id,
      Origin: route.origin,
      Destination: route.destination,
      Distance: route.distance
    }))
  }
};

export const objectDetailsById: Record<string, ObjectDetail> = {
  'fresh-air-inc': freshAirDetail,
  'air-europa': airEuropaDetail,
  endeavor: endeavorDetail,
  horizon: horizonDetail,
  wow: wowDetail,
  ...aircraftDetails,
  ...routeDetails
};
