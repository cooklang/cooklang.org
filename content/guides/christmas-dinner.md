---
title: 'Christmas Dinner from the Command Line'
linkTitle: 'Christmas Dinner'
weight: 13
description: 'Put the whole dinner in one .menu file, scale every dish to your table, and get the shopping list with one command.'
group: everyday
tools: [any text editor, CookCLI, cook server, git]
---

Christmas dinner is a meta-recipe: a recipe of recipes. A dozen dishes, cooked over two days, for a table that does not all eat the same thing.

In Cooklang that is one `.menu` file. It lists the dishes, says how much of each to make, and puts the make-ahead ones on Christmas Eve. CookCLI turns it into a shopping list, and next year you start from a copy.

The example is a real one: the dinner for seven in [the author's own cookbook](https://github.com/dubadub/cookbook), which is public on GitHub, recipes included.

## What you need

- [CookCLI](/cli/) 0.39 or newer (`cook --version`).
- Any text editor, and a terminal.
- Recipes as `.cook` files in one folder. To follow along, use the example cookbook:

```bash
git clone https://github.com/dubadub/cookbook
cd cookbook
```

For your own dinner, work in your own recipe folder. A side dish is a few lines of Cooklang, and [Importing Recipes](/guides/importing-recipes/) covers the ones that live on websites.

Run every command below from the top of the recipe folder. The paths in the menu start there.

## 1. Write the menu

This is all of `Plans/Christmas Dinner 2026.menu`:

```cooklang
---
title: Christmas Dinner 2026
description: Seven of us, two of them kids.
servings: 7
tags: [Christmas]
---

== Christmas Eve (2026-12-24) ==

Make ahead: \
- @./Christmas Dinner/Cranberry and port sauce{2} \
- @./Russian New Year/Olivier Salad{} \
- @./Salads/Beetroot Salad{7%servings}

> Make the Wellington filling today too.

== Christmas Day (2026-12-25) ==

Mains: \
- @./Christmas Dinner/Turkey{} \
- @./Christmas Dinner/Vegetarian Wellington{} \
- @./Sides/Roasted Sweet Potatoes{7%servings}

Kids: \
- @./Dinners/Roasted Chicken Drumsticks{2%servings} \
- @milk{500%ml}

Sides: \
- @./Sides/Mashed Potatoes{7%servings} \
- @./Sides/Best Roasted Vegetables{7%servings} \
- @sourdough bread{1%loaf}

Sauces: \
- @./Christmas Dinner/Gravy{7%servings}

Dessert: guests are bringing it.

Drinks: \
- @./Christmas Dinner/Non-alcoholic Christmas Punch{7%servings} \
- @red wine{3%bottles} \
- @tea
```

- **`== Christmas Eve (2026-12-24) ==`** starts a day. The date in brackets lets you shop for one day at a time in step 4.
- **`@./Sides/Mashed Potatoes{7%servings}`** pulls in a recipe: `@./`, then its path without `.cook`. The braces say how much to make.
- **`@milk{500%ml}`** is a plain ingredient, for things that do not need a recipe. It goes on the shopping list with the rest.
- **`Mains: \`** is ordinary text. The `\` joins a line to the next one, so each course stays together as a list.
- **`> Make the Wellington filling today too.`** is a note. It adds nothing to the list.

It is plain text, so an AI coding tool can write the first draft from the recipes in your folder. [Use Cooklang with Your AI Agent](/guides/ai-agents/) shows how to set one up.

## 2. Scale each dish to the table

Christmas recipes are written for all sorts of numbers. In this cookbook the turkey serves 10, the punch 25 and the beetroot salad 2. The braces even that out:

| You write | You get | Use it for |
|-----------|---------|------------|
| `{}` | The recipe as written | Things you make one of: the turkey, the Wellington |
| `{2}` | Twice the recipe | The cranberry sauce, so there is some for Boxing Day |
| `{7%servings}` | Enough for 7 people | Sides, sauces and drinks for the whole table |

Different people can get different amounts: the kids' drumsticks are `{2%servings}`.

Two things to watch:

- **`{7}` is not seven people.** A bare number multiplies the recipe. The mash serves 10 and takes 2 kg of potatoes, so `{7%servings}` buys 1.4 kg and `{7}` buys 14 kg.
- **`{7%servings}` needs to know what the recipe serves now.** Put `servings: 10` in the recipe's own front matter. Without it, CookCLI prints a warning and lists the dish by name instead of its ingredients.

The `servings: 7` at the top of the menu is a label for the plan. It does not scale anything.

## 3. Read the plan back

```bash
cook recipe "Plans/Christmas Dinner 2026.menu"
```

```
Ingredients:
  Beetroot Salad                (recipe: ./Salads/Beetroot Salad)                              7 servings
  Best Roasted Vegetables       (recipe: ./Sides/Best Roasted Vegetables)                      7 servings
  Cranberry and port sauce      (recipe: ./Christmas Dinner/Cranberry and port sauce)          2
  Gravy                         (recipe: ./Christmas Dinner/Gravy)                             7 servings
  ...
```

Look down the last column for a bare number where you meant `servings`. Misspelled paths are not flagged here. The next command catches those: it stops with `Recipe not found` and names the file.

## 4. Get the shopping list

```bash
cook shopping-list "Plans/Christmas Dinner 2026.menu"
```

```
[fruit and veg]
dill                      1 tbsp
potato                    1.4 kg, 3 medium
carrot                    2 - 3, 700 g, 3 medium
garlic                    7.1 cloves, 1.167 head
[milk and dairy]
butter                    0.233 cup
egg                       5
milk                      0.7 cup, 500 ml
sour cream                7 tbsp
...
[other]
parsnips                  583.333 g
chestnut mushrooms        600 g
puff pastry               320 g
...
```

Every recipe in the menu is opened, scaled and added up. Scaling is exact arithmetic, so round up when you shop: 583.333 g of parsnips is a 600 g bag.

Amounts in the same unit are added together. Amounts in different units sit side by side, like the 1.4 kg of potatoes for the mash and the 3 medium ones for the Olivier salad.

There is no tea or water on the list, because this cookbook's `config/pantry.conf` says they are already in the house. Add `--ignore-pantry` to see everything. The `Unit mismatch` warnings come from the pantry too; [Shopping Lists](/guides/shopping/) explains them, and how to set up your own aisles.

### Shop in two trips

`--from` and `--to` pick days by the dates in the headings. This is the Christmas Eve shop on its own:

```bash
cook shopping-list "Plans/Christmas Dinner 2026.menu" --from 2026-12-24 --to 2026-12-24
```

```
[fruit and veg]
dill            1 tbsp
potato          3 medium
carrot          3 medium
garlic          2 cloves
[milk and dairy]
egg             4
sour cream      7 tbsp
[meat and seafood]
corn beef       1 kg
[tinned goods and baking]
pickles         6
[packaged goods, pasta and sauces]
dried plums     105 g
frozen peas     1 cup
mayonnaise      1 cup
[other]
port            600 ml
brown sugar     350 g
cranberry jelly 4 tbsp
cooked beetroot 1050 g
walnuts         70 g
```

### Add the crackers, take it with you

`--extra` adds things no recipe calls for, and `-o` writes a file in the format its extension names:

```bash
cook shopping-list "Plans/Christmas Dinner 2026.menu" \
  --extra "crackers{7}" --extra "baking paper" -o christmas.md
```

Use `-f json` to pipe the list into something else. This prints only the names:

```bash
cook shopping-list "Plans/Christmas Dinner 2026.menu" -f json | jq -r '.[].items[].name'
```

### Two more guests

Change each `7%servings` to `9%servings` and run the command again. The potatoes for the mash go from 1.4 kg to 1.8 kg.

## 5. Cook from it

Run the web server on your computer and open it on the phone or tablet in the kitchen:

```bash
cook server --host
```

Go to `http://`, your computer's IP address, then `:9080`. Open `Plans`, then the menu. Each dish is a link, and it opens already scaled: the mash, written for 10, opens at 7.

![Two phone screens from cook server: Christmas Day with every dish as a link, and Mashed Potatoes opened at 7 servings with scaled ingredients](/guides/christmas-dinner-phone.jpg)

`--host` lets any device on your network read and edit the recipes, so use it at home and not on public WiFi. To open the server by name, such as `http://kitchen.local:9080`, start it with `--cors-origin`, as in the [Raspberry Pi](/guides/raspberry-pi/) guide.

In the terminal, scale a single recipe with a multiplier. Seven tenths of a recipe for 10 feeds seven:

```bash
cook recipe "Sides/Mashed Potatoes:0.7"
```

## 6. Do it again next year

Copy the file and move the dates:

```bash
cp "Plans/Christmas Dinner 2026.menu" "Plans/Christmas Dinner 2027.menu"
sed -i.bak 's/2026/2027/g' "Plans/Christmas Dinner 2027.menu"
rm "Plans/Christmas Dinner 2027.menu.bak"
```

Change the 7s if the table grew, and swap the dish nobody finished. Anything you fixed in a recipe this year, like a longer roasting time, is already in the file.

Keep the folder in git and you also have a record of what you cooked every Christmas:

```bash
git add "Plans/Christmas Dinner 2027.menu"
git commit -m "Christmas dinner 2027"
```

## See also

- [Meal Planning](/guides/meal-planning/): the same file format for an ordinary week
- [Shopping Lists](/guides/shopping/): aisles, pantry and everything else the list can do
- [Conventions](/docs/conventions/#scaling-referenced-recipes): the full scaling rules
- [The same dinner in Cook Editor and on an iPhone](https://cook.md/help/guides/christmas-dinner), if you would rather not use a terminal
