import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgForm, FormGroup } from '@angular/forms';
import { EventsService } from '../../events/events.service';
import { MitgliederService } from '../mitglieder.service';
import {
    FileError,
    NgxfUploaderService,
    UploadEvent,
    UploadStatus
} from "ngxf-uploader";
import { AuthService } from 'src/app/core/auth/auth.service';
import { UserBasicService } from 'src/app/core/services/user-basic.service';
import { ToastService } from 'src/app/shared/toast.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Team } from '../../teams/teams.types';
import { TeamsService } from '../../teams/teams.service';
@Component({
    selector: 'app-mitglieder-list',
    templateUrl: './mitglieder-list.component.html',
    styleUrls: ['./mitglieder-list.component.scss'],
    providers: [EventsService, MitgliederService, TeamsService]
})
export class MitgliederListComponent implements OnInit {
    currentUser: { user: any, role: string };
    @ViewChild('modalContent2') modalContent2: TemplateRef<any>;
    @ViewChild('modalContent3') modalContent3: TemplateRef<any>;
    @ViewChild('f') floatingLabelForm: NgForm;
    @ViewChild('vform') validationForm: FormGroup;
    @ViewChild(MatPaginator) private _paginator: MatPaginator;
    @ViewChild(MatSort) private _sort: MatSort;
    regularForm: FormGroup;
    password = <any>{};
    user: object;
    page = {
        'page': 1, 'limit': '', 'limit2': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'role': '', 'sort': -1,
        'key': 'createdAt', 'category': '', 'type': '', 'nr': '', 'isDeleted': 'false', 'search': '', 'exactTeamName': '',
    };
    temp = [];
    functionList = [];
    exactTeamNamelist = [];
    usersList = [];
    rolesList = [];
    categoriesList = [];
    loading: boolean;
    order: number;
    modalData = <any>{};
    modalReference;
    csvFile: File;
    progress = 0;
    isUploading = false;
    userListDataSource: MatTableDataSource<any> = new MatTableDataSource();
    userListTableColumns: string[] = [
        "userID",
        "fname",
        "name",
        "mobile",
        "email",
        "function",
        "teams",
        "roles",
        "birthday",
        "action",
    ];
    teams: Team[];

    constructor(
        private _mitgliederService: MitgliederService,
        private _changeDetectorRef: ChangeDetectorRef,
        private Upload: NgxfUploaderService,
        private _authService: AuthService,
        private _userBasicService: UserBasicService,
        private _toaster: ToastService,
        private _teamsService: TeamsService,


    ) {
        this.page.page = 1;
        this.order = -1;
    }

    ngOnInit(): void {
        this.currentUser = this._userBasicService.getUserData();
        this.getPage(1);
        this.onGetData();
        this._teamsService.getAllTeams({ filter: 'junioren' })
            .subscribe(data => {
                this.teams = data;
            });
        // this.user = this.auth.getCurrentUser();
    }

    ngAfterViewInit() {
        this.userListDataSource.paginator = this._paginator;
        this.userListDataSource.paginator.pageSizeOptions = [10, 20, 50];
        this.userListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
        this.userListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;

        this.userListDataSource.sort = this._sort;
    }


    paginatorRangeLabel = (page: number, pageSize: number, length: number) => {
        if (length == 0 || pageSize == 0) { return `0 von ${length}`; }

        length = Math.max(length, 0);

        const startIndex = page * pageSize;

        // If the start index exceeds the list length, do not try and fix the end index to the end.
        const endIndex = startIndex < length ?
            Math.min(startIndex + pageSize, length) :
            startIndex + pageSize;

        return `${startIndex + 1} - ${endIndex} von ${length}`;
    }

    ngOnDestroy(): void { }


    onGetData() {
        // this.sRole.getAllRoles()
        // .subscribe( data => {
        //     this.rolesList = data;
        // });
        // this.sCategory.getAllCategories('')
        // .subscribe( data => {
        //     this.categoriesList = data;
        // });
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------



    calculate_age(dob) {
        if (dob) {
            dob = new Date(dob);
            const diff_ms = Date.now() - dob.getTime();
            const age_dt = new Date(diff_ms);
            return Math.abs(age_dt.getUTCFullYear() - 1970);
        } else {
            return false;
        }
    }

    onDelete(item) {
        if (window.confirm('Wirklich löschen? ')) {
            this._mitgliederService.deleteMember(item)
                .subscribe(
                    response => {
                        this.getPage(1);
                        // this.toastr.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich');
                    },
                    error => {
                        // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
                    });
        }
    }

    updateListFilter(event) {
        // filter our data to show either existing or deleted members
        this.page.isDeleted = event.target.value;
        this.getPage(1);
    }


    updateFilter(event, type) {
        // filter our data
        this.page.filter = event.target.value;
        this.getPage(1);
    }

    updateFilter2(event, type) {
        // filter our data
        this.page[type] = event.target.value;
        this.getPage(1);
    }

    updateNrFilter(event) {
        // filter our data
        this.page.nr = event.target.value;
        this.getPage(1);
    }

   
    updateExactTeamName(event) {
        // filter our data
        this.page.exactTeamName = event.target.value;
        this.getPage(1);
    }

    updateSort(value) {
        this.page.key = value;
        this.page.sort = this.order * -1;
        this.order = this.order * -1;
        this.getPage(1);
    }
    /**
    * Populate the table with new data based on the page number
    * @param page The page to select
    */
    getPage(page: number) {
        this.loading = true;
        this.page.page = page;
        this.page.limit = '';
        this._mitgliederService.getMembers(this.page)
            .subscribe(data => {
                this.page = data.page;
                for (let user of data.data) {
                    if (user.birthday) {
                        let dob = this.getDOB(user.birthday)
                        user.birthday = dob;
                    }

                    for (let role of user.roles) {
                        if (role.name == 'PLAYER') {
                            role.name = 'Spieler'
                        }
                    }
                }
                this.usersList = data.data;
                this.userListDataSource.data = this.usersList;
                this.loading = false;
                this.temp = [...data.data];
                this.resolveFunctionNames();
            });
    }

    getDOB(dob) {
        if (dob.charAt(2) == '.') {
            let year: string = dob.substr(6, 4);
            let month: string = dob.substr(3, 2);
            let day: string = dob.slice(0, 2);
            dob = `${year}-${month}-${day}`;
        }
        return dob;
    }

    //   getAllMembersData() {
    //     const category = this.page.category ? this.categoriesList.find( category => category._id === this.page.category ).name : 'Alle';
    //     this.sDataextract.getAllMembers4Data(this.page).subscribe((res) => {
    //         saveAs(res, `Datenextrakt_${category}.xlsx`);
    //     },
    //     error => {
    //         this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
    //     });
    // }

    /**
   * Handles file errors
   *
   * @param msg
   */
    alertError(msg: FileError) {
        switch (msg) {
            case FileError.NumError:
                alert("Number Error");
                break;
            case FileError.SizeError:
                alert("Size Error");
                break;
            case FileError.TypeError:
                alert("Type Error");
                break;
        }
    }

    async getFile(file: File | FileError | any) {
        if (!(file instanceof File)) {
            this.alertError(file);
            return;
        }
        this.csvFile = file;
        //   console.log('csv file==>', this.csvFile);

        this.upload("csv")
    }

    //  Cancel File Upload
    cancel() {
        this.csvFile = null;
    }

    upload(type: String) {
        if (type === "csv") {
            this.isUploading = true;
            this.Upload.upload({
                url: this._mitgliederService.importMemberData(),// File upload API
                filesKey: "csvFile", // Option
                files: this.csvFile,
                process: true
            }).subscribe(
                (event: UploadEvent) => {
                    this.progress = event.percent;
                    if (event.status === UploadStatus.Completed) {
                        this._toaster.onSuccess("Data imported successfully.", "Erfolgreich", "success");
                        this.getPage(1)
                        this.cancel()
                    }
                },
                (err) => {
                    console.log(err);
                },
                () => {
                    this.isUploading = false;
                }
            );
        }

    }

    /**
    * Track by function for ngFor loops
    *
    * @param index
    * @param item
    */
    trackByFn(index: number, item: any): any {
        return item._id || index;
    }

    resolveFunctionNames() {
        for (let user of this.usersList) {
            if (user.function && !this.functionList.some(str => str.includes(user.function))) {
                this.functionList.push(user.function);
            }
            if (user.exactTeamName && !this.exactTeamNamelist.some(str => str.includes(user.exactTeamName))) {
                this.exactTeamNamelist.push(user.exactTeamName);
            }

        }
        // console.log('functionList ==>',this.functionList)

        let arr = this.removeDuplicates(this.functionList);
        this.functionList = arr;

        let arr2 = this.removeDuplicates(this.exactTeamNamelist);
        this.exactTeamNamelist = arr2;
        this.exactTeamNamelist.sort((a, b) => {
            // Split the team name into parts (e.g., "Junioren A" -> ["Junioren", "A"])
            const teamA = a.split(" ");
            const teamB = b.split(" ");
            
            // First, compare the main part (e.g., "Junioren", "F", "E")
            const mainComparison = teamA[0].localeCompare(teamB[0]);
            
            if (mainComparison !== 0) {
                return mainComparison;
            }
            
            // If the main parts are the same, compare the suffix part (e.g., "A", "B", "Blau")
            return teamA[1].localeCompare(teamB[1]);
        });

        this._changeDetectorRef.markForCheck();

    }

    removeDuplicates(arr) {
        return arr.filter((item, index) => arr.indexOf(item) === index);
    }



}
