import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
// import { log } from 'console';
import { MessageService, PrimeNGConfig, SelectItem } from 'primeng/api';
import { categoryService } from 'src/app/core/services/category.services';
import { productService } from 'src/app/core/services/product.services';
import { saveService } from 'src/app/core/services/save.service';
import { ICategoryInterface } from 'src/app/shared/categoryInterFace';
import { IProductInterface } from 'src/app/shared/product.interface';
import { ISaveInterface } from 'src/app/shared/save.interface';
// import { IProductResponseInterface } from 'src/app/shared/product.interface';

@Component({
  selector: 'product',
  templateUrl: 'product.component.html',
  styleUrls: ['product.component.scss'],
})
export class ProductComponent {
  constructor(
    private productService: productService,
    private primengConfig: PrimeNGConfig,
    private messageService: MessageService,
    private categoryService: categoryService,
    private activeRoute: ActivatedRoute,
    private route: Router, private saves: saveService
  ) { }
  // products: IProductResponseInterface[]=[];
  showProduct: boolean = true;
  selectedProduct: IProductInterface | undefined;
  products: IProductInterface[] = [];
  gridView: boolean = true;
  sortOptions: SelectItem[] = [];
  categoryData: ICategoryInterface[] = [];
  sortOrder!: number;
  filteredProduct: IProductInterface[] = [];
  cartArray: IProductInterface[] = [];
  sortField: any = '';
  cartCount: number = 0;
  categoryId: string | null = '';
  ngOnInit() {
    debugger;
    this.activeRoute.queryParams.subscribe(
      (param: any) => {
        if (param.id) {
          this.categoryId = String(param['id']);
        }
      }
    )
    this.loadCategory();
    this.getData();
    this.filterCategoryProduct();

    this.sortOptions = [
      { label: 'Price High to Low', value: '!price' },
      { label: 'Price Low to High', value: 'price' },
    ];

    this.primengConfig.ripple = true;
  }

  ngDoCheck() {
    // debugger;
    if (this.categoryId) {
      this.filterCategoryProduct();


    }

  }
  getData() {

    this.productService.getProductByStatus('Active').subscribe(
      (data: any) => {
        this.filteredProduct = data;
        console.log('Data Success', data);
      },
      (err: any) => {
        console.log('Error Fetching', err);
      }
    )
  }
  onRowSelect(event: any) {
    this.messageService.add({
      severity: 'info',
      summary: 'Product Selected',
      detail: event.data.name,
    });
  }


  onSortChange(event: any | null) {
    let value = event.value;

    if (value.indexOf('!') === 0) {
      this.sortOrder = -1;
      this.sortField = value.substring(1, value.length);
    } else {
      this.sortOrder = 1;
      this.sortField = value;
    }
  }
  CartDataOverLay(item: any) {
    const findItem = this.cartArray.find((x: any) => x._id === item._id);
    if (findItem) {
      item['qty'] += 1;
    } else {
      item['qty'] = 1;
      this.cartArray.push(item);
    }
    this.cartCount = this.cartArray.reduce(
      (count) => count + this.cartArray.length,
      0
    );
    localStorage.setItem('DataCart', JSON.stringify(this.cartArray));
    return this.cartArray;
  }
  gridViewData(grid: boolean) {
    debugger;
    this.gridView = grid;
  }
  loadCategory() {
    this.categoryService.getAllCategory().subscribe(
      (data: any) => {
        this.categoryData = data;
      }, (error) => {
        console.log('Error Fetching', error);

      }
    )
  }
  filterCategoryProduct() {
    debugger;

    if (this.categoryId) {
      this.showProduct = false;
      this.products = this.filteredProduct.filter((x) => x.category._id === this.categoryId);
    }
    else {
      this.products = this.filteredProduct;
    }

  }
  navigateToDetailProduct(item: IProductInterface) {
    debugger
    this.route.navigate(['/DetailProduct'], { queryParams: { id: item._id } })
    // this.route.navigateByUrl('/DetailProduct')
  }
  addSaveIcon: boolean = true;
  sucessSaveIcon: boolean = false;
  changeIconSave(pro: any) {
    debugger;
  console.log(this.favoritesData);  
    
    // const data = pro;
    // const any= this.favoritesData.find((x)=>pro._id === x._id)
    // console.log(any);
    // const value = any
    if(pro?.add ){
      // data.add = false;
    }else{
      const payload: ISaveInterface = {
        _id: pro._id,
        name: pro.name,
        status: pro.status,
        category: pro.category._id,
        // description:pro.description,
        price: pro.price,
        image: pro.image,
        // qty:pro.qty,
        add: true
      }
  
      this.saves.creatFavorites(payload).subscribe(
        (res) => {
          console.log(res);
          this.favoritesData = res
          
  
        }
      )
      const edited : IProductInterface={
        _id: pro._id,
        name: pro.name,
        status: pro.status,
        category: pro.category._id,
        description:pro.description,
        price: pro.price,
        image: pro.image,
        qty:pro.qty,
        add: true
      }
      this.productService.editProductData(pro._id,edited).subscribe(
         (response)=>{
          console.log(response);
          
        }
      )
     this.getData();
    
    }
    
    
    
  }

  // this.addSaveIcon=false;
  // this.sucessSaveIcon=true;
  favoritesData: ISaveInterface[] = []
  
}



