describe('Chief Time Manager Timetable', function () {
  it('should have a <table> element', function () {
    const table = document.querySelector('table');
    expect(table).not.toBeNull();
  });

  it('should have a <thead> with <th> elements', function () {
    const thead = document.querySelector('table thead');
    expect(thead).not.toBeNull();
    const ths = thead.querySelectorAll('th');
    expect(ths.length).toBeGreaterThan(0);
  });

  it('should have <tbody> with at least 5 rows', function () {
    const rows = document.querySelectorAll('table tbody tr');
    expect(rows.length).toBeGreaterThanOrEqual(5);
  });

  it('should contain 6 columns (Time + 5 weekdays)', function () {
    const headerCells = document.querySelectorAll('table thead tr th');
    expect(headerCells.length).toBe(6);
  });

  it('should use rowspan for at least one activity', function () {
    const rowspanCells = document.querySelectorAll('table td[rowspan]');
    expect(rowspanCells.length).toBeGreaterThan(0);
    const hasRowspan = Array.from(rowspanCells).some(
      (cell) => parseInt(cell.getAttribute('rowspan')) > 1
    );
    expect(hasRowspan).toBe(true);
  });

  it('should style study sessions in blue', function () {
    const cells = document.querySelectorAll('td');
    const studyCell = Array.from(cells).find((cell) =>
      /study/i.test(cell.textContent)
    );
    expect(studyCell).toBeDefined();
    const style = window.getComputedStyle(studyCell);
    const isBlue =
      style.backgroundColor.includes('rgb(0, 0, 255)') ||
      style.backgroundColor.includes('blue') ||
      style.backgroundColor.includes('rgb(219, 234, 254)') ||
      style.backgroundColor.includes('#ADD8E6');
    expect(isBlue).toBe(true);
  });

  it('should apply border to the table', function () {
    const table = document.querySelector('table');
    const style = window.getComputedStyle(table);
    expect(style.border).not.toBe('none');
  });
});
