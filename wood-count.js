function woodcount(table,chair,bed)
{
    const table_wood=3;
    const chair_wood=10;
    const bed_wood=50;
    const alltablewood=table*table_wood;
    const allchairwood=chair_wood*chair;
    const allbedwood=bed*bed_wood;
    const allwood=allbedwood+allchairwood+alltablewood;
    return allwood;
}
const all= woodcount(0,0,1);
console.log(all);