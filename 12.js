function hoursBetweenDays(day1, day2) {
    const months = {
        yanvar:0, january:0, fevral:1, february:1, mart:2, march:2,
        aprel:3, april:3, may:4, iyun:5, june:5, iyul:6, july:6,
        avgust:7, august:7, sentyabr:8, september:8,
        oktyabr:9, october:9, noyabr:10, november:10, dekabr:11, december:11
    };
    function parse(s) {
        let d = parseInt(s.match(/\d+/));
        let m = Object.keys(months).find(k => s.toLowerCase().includes(k));
        return new Date(2024, months[m], d);
    }
    return Math.abs(parse(day2) - parse(day1)) / 36e5; 
}

console.log(hoursBetweenDays("25-october", "oktyabrning 27chisi"));
