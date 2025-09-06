import { BeachModel } from "../../modules/beach/beach.model.ts";

export class SeedBeaches {
  BEACHES_DATA = [
    {
      name: "Praia da Joaquina",
      lat: -27.6377,
      lon: -48.4334,
    },
    {
      name: "Lagoa da Conceição",
      lat: -27.5969,
      lon: -48.4528,
    },
    {
      name: "Praia do Campeche",
      lat: -27.6864,
      lon: -48.4649,
    },
    {
      name: "Praia dos Ingleses",
      lat: -27.4328,
      lon: -48.4023,
    },
    {
      name: "Praia do Santinho",
      lat: -27.4944,
      lon: -48.3837,
    },
    {
      name: "Praia de Canasvieiras",
      lat: -27.4336,
      lon: -48.4525,
    },
  ];

  public async run() {
    const beaches = this.getBeachesData();

    await BeachModel.insertMany(beaches, { ordered: false });
    console.log("✅ Beaches seeded");
  }

  private getBeachesData() {
    return this.BEACHES_DATA.map((beach) => ({
      name: beach.name,
      location: {
        type: "Point",
        coordinates: [beach.lon, beach.lat],
      },
    }));
  }
}
