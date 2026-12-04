# Industrial Wing

- **Type:** Deposit
- **ID:** `d_helix_industry`
- **Listed in:** [Deposits > deposit_cat_rare](groups/deposit-cat-rare.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_helix_industry](https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_helix_industry)

## Info

- **Category:** `deposit_cat_rare`
- **Null Deposit:** No
- **For Colonizable:** Yes
- **Icon:** `d_helix_industry`
- **File:** `sth_deposits.txt`

## Description

Modified cellships suited for manufacturing have been added to the helix.

## Jobs provided (2)

Job slots this deposit adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Artisan](../jobs/artisan.md) (`artisan`): +100 (planet modifier)
- [Factory Worker](../jobs/foundry.md) (`foundry`): +100 (planet modifier)

## Modifiers

- **Planet Modifier:**
  - +10% Metallurgists Production
  - +10% Artisans Production
  - +100 Artisan Jobs
  - +100 Foundry Jobs

## Potential

Conditions for the deposit to be possible on a planet (`potential`):

- Planet class is **Helix**

## Drop Weight

How likely the deposit is to be generated (`drop_weight`):

- Base priority: 0
- **Blocked** if
  - **The star system:**
    - Star flag *"empire_home_system"* is set

---

[Deposits index](index.md) | [All areas](../index.md)
