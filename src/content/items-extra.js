// Items added after the original 26. Kept in their own list, last in every
// ordering, so adding one never changes the anchor text on an older page.
import { N, item, fmt } from '../data/builds.js';

const ing = (id) => item(id);
const flour = ing('tortilla-side');
const corn = ing('taco-shells-side');
const vin = ing('vinaigrette');
const guac = ing('guac');
const salad = N.salad('chicken');
const each = (n) => Math.round(n / 3);

export const EXTRA_ITEMS = [
  {
    slug: 'tortilla',
    name: 'Flour Tortilla',
    keyword: 'chipotle tortilla calories',
    title: 'Chipotle Tortilla Calories: Flour Is 320, Corn Is 70 Each',
    description:
      'A Chipotle burrito tortilla has 320 calories, 50 g of carbs and 600 mg of sodium. Crispy corn taco shells have 70 each. See both compared, side by side.',
    kind: 'ingredient',
    ingredientId: 'tortilla-side',
    totals: flour,
    openingType: 'direct',
    opening: `Chipotle tortilla calories depend on which one you get. The ${flour.serving} flour tortilla used for burritos has ${flour.cal} calories, ${flour.c} g of carbs and ${flour.na} mg of sodium. A crispy corn taco shell has about ${each(corn.cal)}, so an order of three comes to ${corn.cal}.`,
    why: {
      heading: 'Carbs and sodium in the burrito tortilla',
      body: `The flour tortilla holds ${flour.c} g of carbs and ${flour.fib} g of fiber, which leaves ${flour.c - flour.fib} g of net carbs before you add rice or beans. A scoop of white rice has ${ing('white-rice').c} g by comparison. Its ${flour.na} mg of sodium is nearly twice what a serving of chicken has, at ${ing('chicken').na} mg. It also gives you ${flour.p} g of protein.`,
    },
    comparison: {
      heading: 'Flour tortilla vs. three corn taco shells',
      body: `Three crispy corn shells have ${flour.cal - corn.cal} fewer calories than one burrito tortilla, and ${corn.na} mg of sodium against ${flour.na} mg. Fiber is the same at ${flour.fib} g. Corn shells are also made without wheat, while the flour tortilla is the one item on the line that contains it.`,
      rows: [
        ['Flour tortilla (burrito size)', flour],
        ['Three crispy corn shells', corn],
      ],
    },
    faq: [
      {
        q: 'How many calories do you save by skipping the tortilla?',
        a: `Skipping the tortilla saves ${flour.cal} calories, ${flour.c} g of carbs and ${flour.na} mg of sodium. Order the same fillings as a bowl to do it, since the tortilla is the only difference between the two. A <a href="/menu/chicken-burrito/">chicken burrito at ${fmt(N.burrito('chicken').cal)} calories</a> becomes a ${fmt(N.bowl('chicken').cal)}-calorie bowl.`,
      },
      {
        q: 'Does a tortilla on the side have the same calories?',
        a: `Yes, a flour tortilla on the side is the same ${flour.serving} tortilla, so it adds the same ${flour.cal} calories. The saving comes from leaving part of it on the plate. Eating half adds ${flour.cal / 2} calories and ${flour.c / 2} g of carbs to a bowl.`,
      },
      {
        q: 'Which Chipotle tortilla has the least sodium?',
        a: `Crispy corn shells have the least, at about ${corn.na} mg for all three. The burrito tortilla has ${flour.na} mg. That gap makes corn tacos an easy swap in a <a href="/diet/low-sodium/">low-sodium order</a>, because nothing else about the fillings has to change.`,
      },
    ],
  },
  {
    slug: 'vinaigrette',
    name: 'Chipotle-Honey Vinaigrette',
    keyword: 'chipotle vinaigrette calories',
    title: 'Chipotle Vinaigrette Calories: 220 and 850 mg of Sodium',
    description:
      'Chipotle honey vinaigrette has 220 calories, 16 g of fat, 12 g of sugar and 850 mg of sodium in a 2 oz serving. See how it compares with guacamole.',
    kind: 'ingredient',
    ingredientId: 'vinaigrette',
    totals: vin,
    openingType: 'comparison',
    opening: `A ${vin.serving} serving of dressing can add almost half as many calories as the salad under it. Chipotle vinaigrette calories come to ${vin.cal} per serving, and a <a href="/menu/chicken-salad/">chicken salad without dressing</a> has ${salad.cal}. The dressing also has ${vin.na} mg of sodium, the most of any single topping.`,
    why: {
      heading: 'Where the calories, sugar and salt come from',
      body: `Oil supplies most of the calories, with ${vin.f} g of fat per serving. Honey accounts for much of the ${vin.sug} g of sugar. The ${vin.na} mg of sodium is ${Math.round((vin.na / 2300) * 100)}% of the 2,300 mg daily limit, more than the ${flour.na} mg in a burrito tortilla.`,
    },
    comparison: {
      heading: 'Vinaigrette vs. guacamole on a salad',
      body: `The two cost nearly the same in calories, ${vin.cal} against ${guac.cal}, but they add different things. Guacamole brings ${guac.fib} g of fiber and ${guac.sug} g of sugar. The vinaigrette brings ${vin.fib} g of fiber and ${vin.sug} g of sugar, with more than twice the sodium. Fresh tomato salsa works as a lighter dressing at ${ing('mild-salsa').cal} calories.`,
      rows: [
        ['Chipotle-honey vinaigrette', vin],
        ['Guacamole', guac],
      ],
    },
    faq: [
      {
        q: 'How many calories do you save by using half the vinaigrette?',
        a: `Using half of the ${vin.serving} container saves ${vin.cal / 2} calories and ${vin.na / 2} mg of sodium. The dressing comes in its own container, so this is easy to control. Pour a little, mix the salad, and add more only if it needs it.`,
      },
      {
        q: 'Is the Chipotle vinaigrette keto?',
        a: `No, a full serving of the vinaigrette is a poor fit for keto. It has ${vin.c} g of carbs, including ${vin.sug} g of sugar. Guacamole or sour cream adds richness for ${guac.c - guac.fib} g of net carbs or less, as the <a href="/diet/keto/">keto order</a> shows.`,
      },
      {
        q: 'Is Chipotle vinaigrette vegan?',
        a: `No, the vinaigrette contains honey, so it is not vegan. It has no dairy in it. For a <a href="/diet/vegan/">vegan order</a>, dress a salad with one of the four salsas or with guacamole instead. The green chili salsa is the lightest of those at ${ing('green-salsa').cal} calories a serving.`,
      },
    ],
  },
];
