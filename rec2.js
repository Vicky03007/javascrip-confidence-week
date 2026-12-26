function number(count) {
    if (count > 5) {
        return;
    }

    console.log(count);
    number(count + 1);
}

number(1);