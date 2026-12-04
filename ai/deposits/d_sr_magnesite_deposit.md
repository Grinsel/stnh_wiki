# Magnesite Deposits

- **Type:** Deposit
- **ID:** `d_sr_magnesite_deposit`
- **Listed in:** [Deposits > No category (part 1 of 2)](https://www.stnewhorizons.org/ai/deposits/groups/no-category.part-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_sr_magnesite_deposit](https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_sr_magnesite_deposit)

## Info

- **Category:** None
- **Null Deposit:** No
- **For Colonizable:** No
- **Icon:** `d_sr_magnesite_deposit`
- **File:** `STH_orbital_deposits.txt`

## Description

Magnesite is a form of Magnesium Carbonate that is able to interfere with sensor and transporter functions. It can also be used for ship hull and armor construction.

## Resources

Production (and cost to clear, for blockers):

- Category: Mining Deposits
- **Produces:**
  - +5 Magnesite

## Resource links

How this deposit appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Magnesite](https://www.stnewhorizons.org/ai/resources/sr_magnesite.md) (`sr_magnesite`) +5

## Drop Weight

How likely the deposit is to be generated (`drop_weight`):

- Base priority: 0
- **Less likely (x0.5)** if
  - **The star system:**
    - **None of the following:**
      - Star class is **Class G Star** OR Star class is **Class K Star** OR Star class is **Class F star**
- **Blocked** if
  - **The planet:**
    - **Any one of:**
      - Has deposit **Ancient Mine**
      - Has deposit **Ancient Energy Source**
      - Has deposit **Ancient Ruins**
      - Has deposit **Anomalous Readings**
      - Has deposit **Ancient Wreckage**
      - Has Strategic Resource: **yes**
- **Blocked** if
  - **The star system:**
    - Star flag *"hazard_system"* is set

---

[Deposits index](https://www.stnewhorizons.org/ai/deposits/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
