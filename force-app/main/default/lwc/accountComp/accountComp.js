import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import {getRecord } from 'lightning/uiRecordApi';

export default class AccountComp extends LightningElement {
    @api recordId;

    @wire(getRecord, { 
        recordId: '', objectApiName: 'Contact'
    })
    contact;
    handleSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Contact updated successfully',
                variant: 'success'
            })
        );
    }
}