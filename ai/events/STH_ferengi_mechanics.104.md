# STH_ferengi_mechanics.104

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.104`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.104](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_ferengi_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Set variable *"ferengiEnergyLoanAmount"* = \[object Object\]
  - Set variable *"ferengiMineralsLoanAmount"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
OR = {
    check_variable = {
        which = ferengiEnergyLoanAmount
        value > 0
    }
    check_variable = {
        which = ferengiMineralsLoanAmount
        value > 0
    }
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Remember this as target *"ferengi_alliance"*
- **If the following is true:**
  - Set variable *"ferengiEnergyLoanAmount"* = \[object Object\]
- **Then do:**
  - **If the following is true:**
    - Has Energy Credits: Amount: at least 10
  - **Then do:**
    - Remove modifier **"Energy Loan Repayment"**
    - Apply modifier **"Energy Loan Repayment"** for 35 days
    - Set variable *"ferengiEnergyLoanAmount"* = -10
    - **Target "ferengi alliance":**
      - Micro Fixed Energy Reward: **yes**
  - **Otherwise:**
    - Set variable *"ferengiEnergyLoanAmount"* = 2
- **If the following is true:**
  - Set variable *"ferengiMineralsLoanAmount"* = \[object Object\]
- **Then do:**
  - **If the following is true:**
    - Has Minerals: Amount: at least 10
  - **Then do:**
    - Remove modifier **"Minerals Loan Repayment"**
    - Apply modifier **"Minerals Loan Repayment"** for 35 days
    - Set variable *"ferengiMineralsLoanAmount"* = -10
    - **Target "ferengi alliance":**
      - Micro Fixed Minerals Reward: **yes**
  - **Otherwise:**
    - Set variable *"ferengiMineralsLoanAmount"* = 2
- Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        check_variable = {
            which = ferengiEnergyLoanAmount
            value > 0
        }
    }
    if = {
        limit = {
            has_resource = {
                type = energy
                amount >= 10
            }
        }
        remove_modifier = em_small_energy_loan
        add_modifier = {
            modifier = em_small_energy_loan
            days = 35
        }
        change_variable = {
            which = ferengiEnergyLoanAmount
            value = -10
        }
        event_target:ferengi_alliance = {
            micro_fixed_energy_reward = yes
        }
    }
    else = {
        change_variable = {
            which = ferengiEnergyLoanAmount
            value = 2
        }
    }
}
if = {
    limit = {
        check_variable = {
            which = ferengiMineralsLoanAmount
            value > 0
        }
    }
    if = {
        limit = {
            has_resource = {
                type = minerals
                amount >= 10
            }
        }
        remove_modifier = em_small_minerals_loan
        add_modifier = {
            modifier = em_small_minerals_loan
            days = 35
        }
        change_variable = {
            which = ferengiMineralsLoanAmount
            value = -10
        }
        event_target:ferengi_alliance = {
            micro_fixed_minerals_reward = yes
        }
    }
    else = {
        change_variable = {
            which = ferengiMineralsLoanAmount
            value = 2
        }
    }
}
```

## Triggered By (2)

Events that fire this event:

- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`) - via option 1 "Accept the loan."
- [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`)
- depth 4: [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)
- depth 5: [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
