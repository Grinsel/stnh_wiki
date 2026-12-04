# Eternal Gallery and Archive

- **Type:** Megastructure
- **ID:** `STH_grand_archive`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_grand_archive](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_grand_archive)

## Description

A dedicated orbital structure designed to house and display noteworthy objects and specimens we have collected throughout the galaxy.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1800 days
- **Entity:** `grand_archive_entity`
- **Construction entity:** `grand_archive_entity`
- **Upgrade From:** none in the data
- **Portrait:** `STH_grand_archive_background`
- **File:** `STH_grand_archieve.txt`

## Prerequisites (1)

Technologies required:

- [Galactic Archivism](https://www.stnewhorizons.org/ai/tech/tech_society_galactic_archivism.md) (`tech_society_galactic_archivism`)

## Resources (cost, upkeep, production)

- Category: Grand Archive
- **Cost:**
  - **Trigger:**
    - Country Uses Bio Ships: **no**
  - +1000 Alloys
- **Upkeep:**
  - +10 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - +250 Country Vivarium Max Capacity Add

## Potential (when it appears as an option)

- Country type is **Fail text**
- Has researched **Galactic Archivism**
- **Not:** Has Grand Archive:
- **Any one of:**
  - Is player-controlled
  - **Not:** Country flag *"sth_grand_archive_cancel_cooldown"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**

## On Build Complete (what happens when finished)

- **The source:**
  - Remove country flag *"building_grand_archive"*
  - **If the following is true:**
    - Country flag *"grand_archive_destroyed"* is set
  - **Then do:**
    - Trigger event [grand_archive.4580](https://www.stnewhorizons.org/ai/events/grand_archive.4580.md)
- **The source's source -> The planet:**
  - Set planet flag *"has_megastructure"*
- **The source's source:**
  - **If the following is true:**
    - The owner exists
    - **The owner:**
      - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - Rename to **"Federation HQ And Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"terran_empire"* is set
  - **Then do:**
    - Rename to **"Imperial HQ And Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"confederacy_of_earth"* is set
  - **Then do:**
    - Rename to **"Earth HQ And Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"united_earth"* is set
  - **Then do:**
    - Rename to **"Starfleet HQ And Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"Klingon_empire"* is set
  - **Then do:**
    - Rename to **"Imperial War Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - Rename to **"Tal'Shiar Intel Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"cardassian_union"* is set
  - **Then do:**
    - Rename to **"Detapa Council Archive"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - Rename to **"Archive Facility 001"**
  - **Otherwise, if:**
    - The owner exists
    - **The owner:**
      - Country flag *"the_dominion"* is set
  - **Then do:**
    - Rename to **"Dominion Archival Facility"**
  - **Otherwise:**
    - Rename to **"Grand Archive And Museum"**

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `borg_01`
- `confederation`
- `federation`
- `klingon`
- `romulan`
- `terran`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `building_grand_archive`
- `has_megastructure`
- `sth_grand_archive_cancel_cooldown`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
