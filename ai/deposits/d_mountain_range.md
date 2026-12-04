# Impassable Mountains

- **Type:** Deposit
- **ID:** `d_mountain_range`
- **Listed in:** [Deposits > deposit_cat_blockers](https://www.stnewhorizons.org/ai/deposits/groups/deposit-cat-blockers.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_mountain_range](https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_mountain_range)

## Info

- **Category:** `deposit_cat_blockers`
- **Null Deposit:** No
- **For Colonizable:** Yes
- **Icon:** `d_mountain_range`
- **File:** `01_blocker_deposits.txt`

## Description

A vast range of tall and impassable mountains stretches across this region.

## Resources

Production (and cost to clear, for blockers):

- Category: Blockers
- **Cost:**
  - **Trigger:**
    - The source exists
    - **The source:**
      - Has Vanilla Blocker Costs: **yes**
  - +1000 Energy Credits

## Modifiers

- **Planet Modifier:**
  - -2 Max Districts

## Potential

Conditions for the deposit to be possible on a planet (`potential`):

- Planet Size: at least 10

## Drop Weight

How likely the deposit is to be generated (`drop_weight`):

- Base priority: 5
- **More likely (x2)** if
  - Planet class is **Class M-P (Polar)** OR Planet class is **Class Y (Demon)**
- **Less likely (x0.5)** if
  - Planet Size: fewer than 15

---

[Deposits index](https://www.stnewhorizons.org/ai/deposits/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
