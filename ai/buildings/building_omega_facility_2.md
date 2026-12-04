# Omega Facility

- **Type:** Building
- **ID:** `building_omega_facility_2`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_omega_facility_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_omega_facility_2)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `generator`, `mining`, `industrial`, `fortress`, `factory`, `research`
- **Set flags:** `just_queued_boronite`
- **Icon:** `building_omega_facility_1`
- **File:** `STH_buildings.txt`

## Description

Power Plant Upgraded from the Polaric Ion facilities, the Omega facilities utilise omega molecules synthesised using boronite ore which could, if contained successfully, power an entire civilisation. It is however important to note that omega molecules are notoriously unstable and could potentially destroy light years of space around the point of explosion. This building is equivalent to a level 2 Power Plant.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Omega Molecule](https://www.stnewhorizons.org/ai/tech/tech_physics_omega_117.md) (`tech_physics_omega_117`)

## Upgraded from

- [Polaric Ion Power Station](https://www.stnewhorizons.org/ai/buildings/building_polaric_ion_1.md) (`building_polaric_ion_1`)

## Upgrade chain (2 levels)

1. [Polaric Ion Power Station](https://www.stnewhorizons.org/ai/buildings/building_polaric_ion_1.md) (`building_polaric_ion_1`)
2. [Omega Facility](https://www.stnewhorizons.org/ai/buildings/building_omega_facility_2.md) (`building_omega_facility_2`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
  - +50 Omega Molecule
- **Upkeep:**
  - +1 Omega Molecule
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - **Not:** Has Deficit: Omega Molecule
  - +250 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +250
- **Upkeep:** [Omega Molecule](https://www.stnewhorizons.org/ai/resources/sr_boronite.md) (`sr_boronite`) -1
- **Modifies resources (1):**
  - -20% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - -20% Food from Farmers
  - -0.2 Biological Pop Happiness
  - -0.2 Habitability
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +100 Technician Drone Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Borg Empire: **no**
  - Country flag *"omega_disaster_allowed"* is set
- Is Artificial Planet: **no**
- Non Standard Non Industrial Capitals: **no**

## Allow

Conditions that must be met to build it (`allow`):

- Requires Capital 5: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
