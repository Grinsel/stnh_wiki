# Trade Policy

- **Type:** Policy
- **ID:** `trade_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=trade_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=trade_policy)

## Properties

- **Options:** 6
- **File:** `00_policies.txt`
- **Name key:** `policy_trade_policy`

## Description

Trade is an important source of prosperity and brings in a great deal of resources for our empire. We must decide where these resources are best directed.

(Text from localisation key `policy_trade_policy_desc`; the interactive page looks up `trade_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country flag *"economic_policy_unlocked"* is set
- Has researched **Planetary Economic Forum**
- **Not:** Has **Gestalt Consciousness** ethic
- Is not an Assimilator

## Options (6)

Exactly one option of a policy is active at a time.

### Option 1: Wealth Creation

- **Option ID:** `trade_policy_default`

Description (not shown on the interactive page):

The purpose of trade is to generate profits for individuals and revenue for the state. We should focus our trade efforts fully on this creation of wealth. Every 20 Trade Value collected earns us 1 Latinum.

No modifiers listed.

#### Potential of Wealth Creation

Conditions for this option to be available (potential; not shown on the interactive page):

- **Any one of:**
  - Has Federation: **no**
  - **All of:**
    - Has Federation: **yes**
    - **The federation:**
      - **Not:** Has Federation Perk: Trade League

#### AI weight of Wealth Creation

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 2: Consumer Benefits

- **Option ID:** `trade_policy_consumer_goods`
- **Policy flags:** `trade_conversion_consumer_goods`

Description (not shown on the interactive page):

Profits and taxes must take second place to improving the lives of our citizens. We should focus our trade efforts towards the manufacture and distribution of everyday necessities. Every 20 Trade Value collected earns us 0.6 Latinum and 4 Consumer Goods.

No modifiers listed.

#### Potential of Consumer Benefits

Conditions for this option to be available (potential; not shown on the interactive page):

- **Any one of:**
  - Has Federation: **no**
  - **All of:**
    - Has Federation: **yes**
    - **The federation:**
      - **Not:** Has Federation Perk: Trade League

#### AI weight of Consumer Benefits

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

### Option 3: Marketplace of Ideas

- **Option ID:** `trade_policy_unity`
- **Policy flags:** `trade_conversion_unity`

Description (not shown on the interactive page):

Trade can be used not only to move goods around, but also to facilitate the spread of ideas. We should focus our trade efforts towards ensuring that the message of our government is heard on all planets where we do business. Every 20 Trade Value collected earns us 0.6 Latinum and 2 Unity.

No modifiers listed.

#### Potential of Marketplace of Ideas

Conditions for this option to be available (potential; not shown on the interactive page):

- **Any one of:**
  - Has Federation: **no**
  - **All of:**
    - Has Federation: **yes**
    - **The federation:**
      - **None of these:**
        - Has Federation Perk: Trade League
        - Has Federation Perk: Ecclesiastical Funding

#### AI weight of Marketplace of Ideas

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

### Option 4: Trade League

- **Option ID:** `trade_policy_trade_league`
- **Policy flags:** `trade_conversion_trade_league`

Description (not shown on the interactive page):

By banding together in a trade league, we are able to prosper and secure profits on a whole new level. 50% of our collected Trade earns us Energy Credits, Unity, and Supplies. Every 1 earns us 0.3, 0.15, and 0.3.

No modifiers listed.

#### Potential of Trade League

Conditions for this option to be available (potential; not shown on the interactive page):

- Has Federation: **yes**
- **The federation:**
  - Has Federation Perk: Trade League

#### AI weight of Trade League

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1000`

### Option 5: Holy Covenant

- **Option ID:** `trade_policy_holy_covenant`
- **Policy flags:** `trade_conversion_holy_covenant`

Description (not shown on the interactive page):

By banding together in a holy covenant, we may bask in the collective glory of our divine purpose. 50% of our collected Trade earns us Unity. Every 1 earns us 0.375.

No modifiers listed.

#### Potential of Holy Covenant

Conditions for this option to be available (potential; not shown on the interactive page):

- Has Federation: **yes**
- **The federation:**
  - Has Federation Perk: Ecclesiastical Funding

#### AI weight of Holy Covenant

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1000`

### Option 6: Mutual Aid

- **Option ID:** `trade_policy_mutual_aid`
- **Policy flags:** `trade_conversion_mutual_aid`

Description (not shown on the interactive page):

By reinvesting our surplus back into the cooperative, we ensure that all our members may thrive according to their needs and shared aspirations. 75% each of our collected Trade earns us Energy Credits, Minerals, Food, and Unity. Every 1 earns us 0.27, 0.27, 0.27, and 0.1.

No modifiers listed.

#### Potential of Mutual Aid

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Worker Coop Empire: **yes**

#### AI weight of Mutual Aid

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1000`

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Planetary Economic Forum](https://www.stnewhorizons.org/ai/tech/tech_society_12457.md) (`tech_society_12457`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
