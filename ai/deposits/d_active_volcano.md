# Active Volcano

- **Type:** Deposit
- **ID:** `d_active_volcano`
- **Listed in:** [Deposits > deposit_cat_blockers](https://www.stnewhorizons.org/ai/deposits/groups/deposit-cat-blockers.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_active_volcano](https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_active_volcano)

## Info

- **Category:** `deposit_cat_blockers`
- **Null Deposit:** No
- **For Colonizable:** Yes
- **Icon:** `d_active_volcano`
- **File:** `01_blocker_deposits.txt`

## Description

There is an active volcano in this region, spewing forth lava and volcanic gases.

## Resources

Production (and cost to clear, for blockers):

- Category: Blockers
- **Cost:**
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
- **Less likely (x0.5)** if Planet class is **Class M-P (Polar)**
- **More likely (x2)** if
  - Planet class is **Class Y (Demon)** OR Planet class is **Class M-H (Torrid)**
- **Less likely (x0.5)** if
  - Planet Size: fewer than 15

---

[Deposits index](https://www.stnewhorizons.org/ai/deposits/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
