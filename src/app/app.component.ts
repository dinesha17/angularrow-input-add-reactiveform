import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  transactionForm!: FormGroup;
  totalAmount = 0;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.transactionForm = this.fb.group({
      rows: this.fb.array([]),
    });

    this.loadData();
  }

  // Shortcut
  get rows(): FormArray {
    return this.transactionForm.get('rows') as FormArray;
  }

  // Load JSON data
  loadData() {
    const data = [
      { accountNo: 'ACC001', branch: 'Chennai', balance: 50000, amount: 0 },
      { accountNo: 'ACC002', branch: 'Madurai', balance: 75000, amount: 0 },
      { accountNo: 'ACC003', branch: 'Coimbatore', balance: 30000, amount: 0 },
    ];

    data.forEach((item) => {
      this.rows.push(
        this.fb.group({
          accountNo: [item.accountNo],
          branch: [item.branch],
          balance: [item.balance],
          amount: [item.amount],
          isEdit: [false],
          oldAmount: [item.amount],
        })
      );
    });
  }

  editRow(row: FormGroup) {
    row.patchValue({
      oldAmount: row.value.amount,
      isEdit: true,
    });
  }

  saveRow(row: FormGroup) {
    row.patchValue({
      isEdit: false,
    });
    this.calculateTotal();
  }

  cancelRow(row: FormGroup) {
    row.patchValue({
      amount: row.value.oldAmount,
      isEdit: false,
    });
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.rows.controls.reduce(
      (sum, row) => sum + Number(row.value.amount || 0),
      0
    );
  }
}
