// import { JsonPipe } from '@angular/common';
import { Component, DoCheck, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { OverlayPanel } from 'primeng/overlaypanel';
import { AuthService } from 'src/app/core/services/auth.service';
import { CustomerService } from 'src/app/core/services/customer.service';
import { OrderService } from 'src/app/core/services/order.service';
import { productService } from 'src/app/core/services/product.services';
import { ICustomerInterFace } from 'src/app/shared/customer.interface';
import { IProductInterface } from 'src/app/shared/product.interface';
// import { DialogModule } from 'primeng/dialog';
// import { ButtonModule } from 'primeng/button';
// import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-header',
  templateUrl: 'app-header.component.html',
  styleUrls: ['app-header.component.scss'],
})
export class AppHeaderComponent implements DoCheck {
  constructor(
    private route: Router,
    private customerService: CustomerService,
    private fb: FormBuilder,
    private authService: AuthService,
    // private productService: productService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private orderService: OrderService,
    private prodSer: productService
  ) {}
  showSearch: boolean = false;
  visible: boolean = false;
  accountCreate: boolean = false;
  customerData: ICustomerInterFace[] = [];
  customerFormSignUp!: FormGroup;
  loginFormGroup!: FormGroup;
  loginButton: boolean = true;
  selectedProduct: any; // Selected product variable
  cartCount: number = 0;
  cartArray: IProductInterface[] = [];
  searchPro: string = '';
  // cartBadge:boolean = false;
  onRowSelect(event: any) {
    this.messageService.add({
      severity: 'info',
      summary: 'Product Selected',
      detail: event.data.name,
    });
  }
  items!: MenuItem[];
  scrollableItems!: MenuItem[];
  // work=localStorage.getItem(JSON.parse('loginCustomerInfo'));

  count: number | undefined = 0;

  activeItem!: MenuItem;
  ngDoCheck(): void {
    // debugger;
    const logInfo = localStorage.getItem('LoginCustomer');
    const data = localStorage.getItem('DataCart');
    const length = data ? JSON.parse(data).length : 0;
    // const logParse =  JSON.parse(logInfo) ;
    if (logInfo) {
      this.loginButton = false;
    } else {
      this.loginButton = true;
    }
    if (length) {
      this.cartCount = length;
    } else if (length == 0) {
      this.cartCount = 0;
    }
  
  }

  cartShopping() {
    debugger;
    const dataItem = localStorage.getItem('DataCart');
    if (dataItem) {
      this.cartArray = JSON.parse(dataItem);
      this.cartCount = this.cartArray.reduce(
        (count) => count + this.cartArray.length,
        0
      );
    }
  }
  placeOrder() {
    debugger;
    const customer = localStorage.getItem('LoginCustomer');
    // const cart = localStorage.getItem('DataCart');

    if (customer) {
      const parseData = JSON.parse(customer);
      // const parseDataCart = JSON
      // .parse(cart);
      // const data = parseDataCart?.length;
      const customerData = parseData?.customer?.customer;
      let orderDetails: any = [];
      if (this.cartArray && this.cartArray.length > 0) {
        this.cartArray.forEach((element: any) => {
          let orderInfo: any = {
            amount: element.price,
            qty: element.qty,
            productId: element._id,
            image: element.image,
          };
          orderDetails.push(orderInfo);
        });
      }
      const orderData = {
        customerId: customerData._id,
        orderDetails: orderDetails,
        comment: 'Urgent Order quick for the delivery!',
        status: 'Pending',
        orderDate: new Date(),
      };
      this.orderService.createOrder(orderData).subscribe(
        (response: any) => {
          console.log('Order placed successfully:', response);
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Your order has been placed successfully!',
          });
          this.cartArray = [];
          localStorage.removeItem('DataCart');
        },
        (error: any) => {
          console.error('Error placing order:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'There was an error placing your order. Please try again.',
          });
        }
      );
      // alert( `Your Name is ${customerData?.name} . Your Cart Item is ${data} and your total bill is ${this.calculateAmount()}`)
      // this.messageService.add({
      //   severity: 'info',
      //   summary: 'Checkout Item',
      //   detail: `Your Name is ${
      //     customerData?.name
      //   } . Your Cart Item is ${data} and your total bill is ${this.calculateAmount()}`,
      // });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'No account Found',
        detail: 'Please Logging First!',
      });
      // this.route.navigateByUrl('/');
      this.visible = true;
    }
  }

  ngOnInit() {
    this.initialize();
    this.getProducts();
    this.getDataCart();
  }

  getDataCart() {
    const data = localStorage.getItem('DataCart');
    if (data) {
      this.cartArray = JSON.parse(data);
      this.cartCount = this.cartArray.reduce(
        (count) => count + this.cartArray.length,
        0
      );
    }
  }
  alert: string = 'No Item in Cart';
  removeCart(index: number) {
    debugger;
    this.confirmationService.confirm({
      message: 'Do you want to delete this record?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass: 'p-button-danger p-button-text',
      rejectButtonStyleClass: 'p-button-text p-button-text',
      acceptIcon: 'none',
      rejectIcon: 'none',

      accept: () => {
        // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
        this.cartArray.splice(index, 1);
        localStorage.removeItem('DataCart');
        this.cartCount = this.cartArray.reduce(
          (count) => count + this.cartArray.length,
          0
        );

        localStorage.setItem('DataCart', JSON.stringify(this.cartArray));
        this.visible = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Deleted',
          detail: 'Item Deleted From Cart',
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected this item for delete',
        });
      },
    });
  }

  calculateAmount() {
    let amount = 0;
    // amount += item.qty * item.price;
    this.cartArray.forEach((element: any) => {
      amount += element.qty * element.price;
    });

    return amount;
  }
  addQty(item: any) {
    debugger;
    return (item.qty = item.qty + 1);
  }
  RemoveQty(item: any) {
    debugger;

    return (item.qty = item.qty - 1);
  }
  goToPage(pageURL: string) {
    this.route.navigateByUrl(`/${pageURL}`);
  }
  showDialog() {
    debugger;
    this.visible = true;
    this.accountCreate = false;
  }
  creatAccount() {
    this.accountCreate = true;
  }
  initialize() {
    this.loginFormGroup = this.fb.group({
      _id: [''],
      email: ['', Validators.required],
      password: ['', Validators.required],
    });
    this.customerFormSignUp = this.fb.group({
      _id: [''],
      name: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required],
      address: ['', Validators.required],
      phoneNumber: ['', Validators.required],
    });
  }

  signUP() {
    debugger;
    //api call to create customer account
    const formData = this.customerFormSignUp.value;
    const payload: ICustomerInterFace = {
      _id: formData._id,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      address: formData.address,
      phoneNumber: formData.phoneNumber,
    };

    if (!this.customerFormSignUp.controls['_id'].value) {
      this.customerService.addSignUpData(payload).subscribe(
        (res) => {
          console.log('Api Success', res);
          this.customerFormSignUp.reset();
        },
        (err) => {
          console.log('Fetching Error', err);
        }
      );
    }
    this.accountCreate = false;
  }

  login() {
    debugger;
    const { email, password } = this.loginFormGroup.value;
    if (this.loginFormGroup.valid) {
      this.authService.login({ email, password }).subscribe(
        (response) => {
          // this.loginError= null;

          console.log(response);
          localStorage.setItem(
            'LoginCustomer',
            JSON.stringify({ authToken: response._id, customer: response })
          );
          this.loginFormGroup.reset();
          this.visible = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Login Successfully',
            detail: 'Your account successfully Logged In Our Bazar!',
          });

          this.route.navigateByUrl('/Home');
        },
        (error) => {
          this.visible = false;
          this.route.navigateByUrl('/Home');
          this.loginFormGroup.reset();
          this.messageService.add({
            severity: 'error',
            summary: 'Invalid',
            detail: 'Invalid UserName and Password!',
          });
          console.log('Error Fetching ', error);
        }
      );
    }
  }
  logOut() {
    this.confirmationService.confirm({
      message: 'Do you want to delete Your Account',
      header: 'LoggedOut Confirmation',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass: 'p-button-danger p-button-text',
      rejectButtonStyleClass: 'p-button-text p-button-text',
      acceptIcon: 'none',
      rejectIcon: 'none',

      accept: () => {
        // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });

        localStorage.removeItem('LoginCustomer');
        this.route.navigateByUrl('/Home');
        this.messageService.add({
          severity: 'error',
          summary: 'logged Out!',
          detail: 'You are LoggedOut From Our Store.You have no account here',
        });
       
      },
      reject: () => {
        this.messageService.add({
          severity: 'warn',
          summary: 'Warning for loggedOut',
          detail: 'Continue login account for shopping',
        });
      },
    });
  }
  showSearchBar() {
    this.showSearch = !this.showSearch;
  }
  filteredProduct: IProductInterface[] = [];
  productData: IProductInterface[] = [];
  getProducts() {
    this.prodSer.getAllProduct().subscribe((data: any) => {
      this.productData = data;
      this.filteredProduct = data;
    });
    
  }
  // filterCategoryProduct() {
  //   debugger;

  //   if (this.searchPro) {
  //     // this.showProduct = false;
  //     this.productData = this.filteredProduct.filter(
  //       (x) => x.name === this.searchPro
  //     );
  //   } else {
  //     this.productData = this.filteredProduct;
  //   }
  // }

  searchTerm: string = '';
  filterProducts(event: any, overlay: OverlayPanel) {
    debugger;
    this.searchTerm = event.target.value.toLowerCase();

    if (this.searchTerm.trim() !== '') {
      this.productData = this.filteredProduct.filter(product =>
        product.name.toLowerCase().includes(this.searchTerm)
      );
      overlay.show(event); // Show overlay when typing starts
    } else {
      this.productData = this.filteredProduct; // Show all if input is empty
      overlay.hide(); // Hide overlay if search is cleared
    }
    if(this.searchTerm.trim() == ''){
      this.productData = this.filteredProduct;
    }
  }
  goDetails(product:IProductInterface){
    this.route.navigate(['/DetailProduct'],{queryParams:{id:product._id}})
  }
  
}
